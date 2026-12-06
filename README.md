# Portfolio Numérique — Maintenance Intelligente et Stratégies 4.0

**Module :** Sûreté de Fonctionnement (SdF) et Maintenance — **ENSIT**  
**Encadrant :** Prof. Fayçal Ben Hmida  
**Équipe :** Groupe de 6 étudiants (ENSIT)

> *De l'Analyse Statistique FMDS au Pronostic RUL par IA Hybride (Aéronautique & Énergie)*

---

## Présentation du Projet

Ce dépôt regroupe l'application web interactive (**React + Vite + Tailwind CSS + Recharts**), les résultats expérimentaux réels issus de Kaggle (`data/`, `plots/`), les modèles entraînés (`models/`) ainsi qu'un script autonome d'inférence CLI (`demo_inference.py`) pour la soutenance.

L'ensemble des tableaux, cartes KPI et graphiques interactifs du portfolio est **directement relié aux fichiers JSON expérimentaux réels** :

1. **Analyse FMDS & Fiabilité Statistique (`data/fmds_reliability_results.json`)**
   - Ajustement **Weibull Maximum de Vraisemblance (MV)** (`β = 4.4087`, `η = 225.03` cycles, `MTTF = 205.11` cycles) et **Weibull MCO — Rangs médians de Bernard** (`β = 5.52`, `η = 223.44` cycles) sur les `100` moteurs complets d'entraînement (`MTTF empirique = 206.31 ± 46.11` cycles, test KS `D = 0.1565`, `p = 0.0132`).
   - Estimateurs non-paramétriques **Kaplan-Meier**, **Nelson-Aalen** et **Fleming-Harrington** sur la flotte complète de `200` moteurs (`100` pannes + `100` moteurs test censurés à droite).
   - Simulateur interactif Weibull (courbe en baignoire) pilotable en direct.

2. **PHM Aéronautique — Turboréacteurs NASA C-MAPSS FD001 (`data/cmapss_fd001_results.json`)**
   - Benchmark complet de **7 architectures ML/DL** sur 5 graines (`RandomForest`, `XGBoost`, `LSTM`, `CNN_LSTM`, `LSTM_Attention`, `Hybrid_LSTM`, `Hybrid_LSTM_Attention`).
   - Meilleur modèle : **`Hybrid_LSTM_Attention`** (`Ensemble RMSE = 12.20` cycles, `Ensemble MAE = 9.18` cycles, `Ensemble Score NASA = 256.1`), combinant *Feature Attention*, encodeur LSTM 2 couches (bottleneck 32D) et statistiques de fenêtre injectées dans XGBoost.
   - Visualisation interactive des `100` moteurs de test et sélecteur moteur `#1` à `#100` avec décision GMAO (`Critique < 25`, `Surveillance 25–60`, `Sain > 60`).

3. **PHM Énergie — Batteries Li-Ion (`data/battery_rul_results.json`)**
   - Jeu de données calibré NASA PCoE (`25` cellules : `18` train / `7` test `#19` à `#25`, `Q0 = 2.0 Ah`, `EOL = 1.4 Ah` / `70% SOH`, coupure à `50%`).
   - Comparaison **Modèle Mathématique** `Q(k) = Q0 - a*(exp(b*k) - 1) - c*k` (`MAE = 143.57` cycles, `RMSE = 192.98`) vs **Modèle Hybride IA `LSTM-Attention + XGBoost`** (`MAE = 14.22` cycles, `RMSE = 16.88`, soit ~10,1× moins d'erreur MAE).

---

## Structure du Dépôt

```text
.
├── data/                         # Résultats expérimentaux JSON & CSV Kaggle
│   ├── battery_rul_results.json
│   ├── cmapss_fd001_results.json
│   ├── fmds_reliability_results.json
│   └── summary.csv
├── models/                       # Modèles entraînés Keras, XGBoost & scalers
│   ├── battery_lstm_attention.keras
│   ├── battery_xgb.json
│   ├── battery_preprocess.pkl
│   ├── model_LSTM_Attention_seed0..4.keras
│   ├── scaler.pkl
│   └── config.json
├── plots/                        # Figures statiques de référence Kaggle (.png)
├── portfolio-sdf/                # Application Web React + Vite + Tailwind + Recharts
│   ├── public/plots/
│   ├── src/
│   │   ├── components/           # Sections 1 à 8, Hero, Navbar, Onglets Section 5
│   │   ├── content/              # Quiz (10 QCM), Glossaire (17 termes), Réf. IEEE
│   │   ├── data/                 # Copie des 3 JSON liés au bundle Vite
│   │   └── lib/                  # Types TypeScript, chargeur JSON, formules Weibull
│   └── dist/                     # Build statique prêt pour Netlify Drop
├── demo_inference.py             # Script CLI d'inférence hybride Batterie Li-Ion
└── README.md
```

---

## Installation & Lancement en Local

### 1. Application Web (`portfolio-sdf/`)

Prérequis : **Node.js ≥ 20** et **npm**.

```bash
cd portfolio-sdf
npm install
npm run dev
```

Pour générer le build statique prêt à déployer (ex. **Netlify Drop**) :

```bash
cd portfolio-sdf
npm run build
# Dossier de sortie : portfolio-sdf/dist
```

> **Note :** L'application intègre un mode impression PDF optimisé (`Exporter en PDF / Imprimer` + `@media print`) qui déploie automatiquement les 3 onglets de la Section 5 et leurs graphiques Recharts avant impression.

### 2. Démonstration d'Inférence CLI (`demo_inference.py`)

Prérequis : environnement **Python 3.10–3.12** avec `tensorflow`, `xgboost`, `scikit-learn`, `joblib` et `numpy`.

```bash
# Exécution sur la séquence d'exemple intégrée (15 cycles × 6 capteurs)
python demo_inference.py

# Ou sur un fichier CSV contenant au moins 15 cycles
python demo_inference.py --csv chemin/vers/cycles_batterie.csv
```

---

## Contenu Pédagogique (8 Sections)

1. **Généralités sur la Maintenance Industrielle** (1.0 → 4.0, NF EN 13306, ISO 55000, FMDS)
2. **Maintenance 4.0 & GMAO 4.0** (Architecture IIoT → Edge → Cloud → IA → GMAO, SAP PM, Maximo, Fiix, UpKeep, Siemens MindSphere & Schneider EcoStruxure)
3. **Lean Maintenance** (TPM / TRS, 5S, RCM / AMDEC, Lean Six Sigma DMAIC)
4. **Maintenance Prédictive (PdM)** (Vibrations, Thermographie IR, Huile, Ultrasons, Passerelle **Python ↔ MATLAB Toolboxes**)
5. **Pronostic, PHM & Résultats Expérimentaux** (Tableaux de bord interactifs FMDS, C-MAPSS FD001 & Batteries Li-Ion)
6. **Management Énergétique & ISO 50001** (Cycle PDCA, SER, IPE, couplage Maintenance 4.0 & SOH)
7. **Conclusion & Perspectives** (Jumeaux Numériques & Maintenance Prescriptive)
8. **Annexes** (Quiz interactif 10 questions, Glossaire technique filtrable, 9 références IEEE)
