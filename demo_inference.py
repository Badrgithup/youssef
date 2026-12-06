#!/usr/bin/env python3
"""
Script de démonstration CLI — Inférence Hybride IA (LSTM-Attention + XGBoost)
Module : Sûreté de Fonctionnement (SdF) et Maintenance — ENSIT
Encadrant : Prof. Fayçal Ben Hmida

Charge les artefacts entraînés :
  - battery_preprocess.pkl (scaler MinMaxScaler, features, seq_len=15, rul_max)
  - battery_lstm_attention.keras (encodeur séquentiel + couche goulot "bat_bottleneck")
  - battery_xgb.json (régresseur final sur caractéristiques fusionnées 18 + 32 = 50)
"""

from __future__ import annotations

import argparse
import os
import pickle
import sys
from pathlib import Path
from typing import Any

import numpy as np


def resolve_models_dir(explicit_dir: str | None = None) -> Path:
    """Résout le dossier des modèles (./models ou ./portfolio_export/models)."""
    candidates = []
    if explicit_dir:
        candidates.append(Path(explicit_dir))
    script_dir = Path(__file__).resolve().parent
    candidates.extend([
        script_dir / "models",
        script_dir / "portfolio_export" / "models",
        Path.cwd() / "models",
        Path.cwd() / "portfolio_export" / "models",
    ])
    for cand in candidates:
        if (cand / "battery_preprocess.pkl").exists():
            return cand
    raise FileNotFoundError(
        "Impossible de trouver 'battery_preprocess.pkl' dans ./models/ ou ./portfolio_export/models/."
    )


def load_preprocess(pkl_path: Path) -> dict[str, Any]:
    """Charge le dictionnaire de prétraitement (joblib puis pickle en repli)."""
    try:
        import joblib
        return joblib.load(pkl_path)
    except Exception:
        with open(pkl_path, "rb") as f:
            return pickle.load(f)


def extract_stats(window: np.ndarray) -> np.ndarray:
    """
    Calcule les statistiques tabulaires d'une fenêtre normalisée (seq_len, n_features) :
    concaténation de [dernier cycle, moyenne temporelle, écart-type temporel] -> (18,).
    """
    return np.concatenate([window[-1], window.mean(axis=0), window.std(axis=0)])


def build_sample_battery_window(seq_len: int = 15) -> np.ndarray:
    """
    Génère une séquence réaliste de 15 cycles consécutifs de dégradation Li-Ion
    pour les 6 capteurs :
      [voltage_mean, temp_mean, temp_max, internal_resistance, discharge_time, capacity]
    """
    cycles = np.arange(seq_len, dtype=np.float32)
    voltage_mean = 3.53 - 0.0028 * cycles
    temp_mean = 28.4 + 0.14 * cycles
    temp_max = 37.2 + 0.22 * cycles
    internal_resistance = 0.052 + 0.0011 * cycles
    discharge_time = 2920.0 - 18.5 * cycles
    capacity = 1.725 - 0.0085 * cycles

    sample = np.column_stack([
        voltage_mean,
        temp_mean,
        temp_max,
        internal_resistance,
        discharge_time,
        capacity,
    ]).astype(np.float32)
    return sample


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Démonstration d'inférence RUL Batterie Li-Ion (LSTM-Attention + XGBoost)"
    )
    parser.add_argument(
        "--models-dir",
        type=str,
        default=None,
        help="Chemin optionnel vers le dossier contenant les modèles.",
    )
    parser.add_argument(
        "--csv",
        type=str,
        default=None,
        help="Chemin optionnel vers un CSV contenant au moins 15 cycles avec les 6 colonnes capteurs.",
    )
    args = parser.parse_args()

    os.environ.setdefault("TF_CPP_MIN_LOG_LEVEL", "2")

    try:
        import tensorflow as tf
        import xgboost as xgb
    except ImportError as exc:
        print(
            f"[ERREUR] Dépendance manquante pour l'inférence en direct : {exc}\n"
            "Assurez-vous d'exécuter ce script dans un environnement Python (3.10–3.12) "
            "disposant de tensorflow, xgboost, scikit-learn, joblib et numpy.",
            file=sys.stderr,
        )
        return 1

    models_dir = resolve_models_dir(args.models_dir)
    preprocess_path = models_dir / "battery_preprocess.pkl"
    keras_path = models_dir / "battery_lstm_attention.keras"
    xgb_path = models_dir / "battery_xgb.json"

    print("=" * 72)
    print("  DÉMONSTRATION PRONOSTIC RUL BATTERIE LI-ION — ARCHITECTURE HYBRIDE IA")
    print("  ENSIT • Module Sûreté de Fonctionnement (SdF) & Maintenance")
    print("=" * 72)
    print(f"Dossier modèles : {models_dir}")

    # 1. Chargement du prétraitement
    prep = load_preprocess(preprocess_path)
    scaler = prep["scaler"]
    features: list[str] = list(prep["features"])
    seq_len: int = int(prep.get("seq_len", 15))
    rul_max: float = float(prep.get("rul_max", 1.0))

    print(f"Capteurs ({len(features)}) : {', '.join(features)}")
    print(f"Longueur de fenêtre : {seq_len} cycles | Facteur rul_max : {rul_max:.2f}")

    # 2. Chargement ou génération de la séquence d'entrée
    if args.csv:
        import pandas as pd

        df = pd.read_csv(args.csv)
        missing = [c for c in features if c not in df.columns]
        if missing:
            raise ValueError(f"Colonnes manquantes dans le CSV : {missing}")
        if len(df) < seq_len:
            raise ValueError(f"Le CSV doit contenir au moins {seq_len} cycles (trouvé : {len(df)}).")
        raw_window = df[features].iloc[-seq_len:].to_numpy(dtype=np.float32)
        source_label = f"Fichier CSV ({args.csv}, {seq_len} derniers cycles)"
    else:
        raw_window = build_sample_battery_window(seq_len=seq_len)
        source_label = "Séquence d'exemple simulée (15 cycles, capacité ~1.725 -> 1.606 Ah)"

    print(f"Entrée évaluée : {source_label}")

    # 3. Normalisation et extraction des statistiques tabulaires (18 variables)
    scaled_window = scaler.transform(raw_window)
    X_seq = scaled_window.reshape(1, seq_len, len(features))
    X_tab = extract_stats(scaled_window).reshape(1, -1)

    # 4. Chargement du modèle LSTM-Attention et extraction du bottleneck (32 variables)
    lstm_model = tf.keras.models.load_model(keras_path, compile=False)
    bottleneck_extractor = tf.keras.Model(
        inputs=lstm_model.input,
        outputs=lstm_model.get_layer("bat_bottleneck").output,
    )

    bottleneck_emb = bottleneck_extractor.predict(X_seq, verbose=0)
    lstm_raw_pred = float(lstm_model.predict(X_seq, verbose=0).squeeze())
    lstm_rul_pred = max(0.0, lstm_raw_pred * rul_max)

    # 5. Fusion des caractéristiques (18 + 32 = 50) et prédiction XGBoost
    X_fused = np.hstack([X_tab, bottleneck_emb])
    xgb_model = xgb.XGBRegressor()
    xgb_model.load_model(str(xgb_path))
    hybrid_rul_pred = float(np.clip(xgb_model.predict(X_fused), 0.0, None)[0])

    # 6. Affichage des résultats pour la soutenance
    latest_cap = float(raw_window[-1, features.index("capacity")])
    soh_pct = (latest_cap / 2.0) * 100.0
    if hybrid_rul_pred < 25:
        status = "CRITIQUE — Remplacement / Mise en seconde vie urgente"
    elif hybrid_rul_pred <= 60:
        status = "SURVEILLANCE — Planifier intervention GMAO 4.0"
    else:
        status = "SAIN — Fonctionnement nominal sous suivi continu"

    print("-" * 72)
    print(f"Capacité dernier cycle : {latest_cap:.3f} Ah (SOH = {soh_pct:.1f} % | EOL = 1.400 Ah)")
    print(f"Dimensions fusionnées  : X_tab {X_tab.shape} + bat_bottleneck {bottleneck_emb.shape} -> {X_fused.shape}")
    print(f"Prédiction LSTM seul   : {lstm_rul_pred:.2f} cycles")
    print(f"Prédiction Hybride IA  : {hybrid_rul_pred:.2f} cycles (LSTM-Attention + XGBoost)")
    print(f"Décision Maintenance   : {status}")
    print("=" * 72)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
