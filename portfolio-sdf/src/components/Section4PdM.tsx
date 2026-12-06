import React from 'react';
import { Activity, Cpu, Droplets, Flame, Radio, Waves } from 'lucide-react';
import { SectionShell } from './SectionShell';

const MONITORING_TECHS = [
  {
    name: 'Analyse Vibratoire',
    icon: <Activity className="w-5 h-5" />,
    tools: 'FFT, Enveloppe spectrale, Ondelettes, Kurtosis',
    desc: 'Détection des défauts de roulements (BPFO, BPFI, BSF), balourds, désalignements et engrenages par extraction d’indicateurs temporels (RMS, facteur de crête) et fréquentiels.',
  },
  {
    name: 'Thermographie Infrarouge',
    icon: <Flame className="w-5 h-5" />,
    tools: 'Caméra IR, Cartographie ΔT, Émissivité',
    desc: 'Contrôle non destructif sans contact identifiant les points chauds sur armoires électriques, connexions HTA/BT, paliers surchauffés et déséquilibres thermiques de packs batteries.',
  },
  {
    name: 'Analyse d’Huile (Tribologie)',
    icon: <Droplets className="w-5 h-5" />,
    tools: 'Spectrométrie ICP, Viscosité, ISO 4406, Ferrographie',
    desc: 'Quantification des particules métalliques d’usure (Fe, Cu, Cr), de la contamination aqueuse et de l’oxydation du lubrifiant dans les réducteurs et turbines.',
  },
  {
    name: 'Contrôle par Ultrasons',
    icon: <Waves className="w-5 h-5" />,
    tools: 'Haute fréquence (20–100 kHz), Hétérodyne',
    desc: 'Repérage très précoce des frottements secs de roulements (avant élévation thermique), des fuites d’air comprimé, de la cavitation hydraulique et des décharges partielles.',
  },
];

const PYTHON_MATLAB_BRIDGE = [
  {
    stage: 'Loi de Weibull (MV / MCO)',
    python: 'scipy.stats.weibull_min.fit() & régression log-log rangs de Bernard',
    matlab: "wblfit(lifetimes) / wblplot() (Statistics and Machine Learning Toolbox)",
    role: 'Estimation de β (forme) et η (échelle) en fiabilité paramétrique.',
  },
  {
    stage: 'Survie non-paramétrique & Censure',
    python: 'Kaplan-Meier, Nelson-Aalen, Fleming-Harrington (tableurs censurés)',
    matlab: "ecdf(t, 'Censoring', cens, 'Function', 'survivor' | 'cumhazard')",
    role: 'Estimation de R(t) et H(t) en présence d’équipements censurés à droite.',
  },
  {
    stage: 'Modèles à risques & IC',
    python: 'lifelines / statsmodels / bootstrap SciPy',
    matlab: 'coxphfit() & bootci() (intervalles de confiance bootstrap)',
    role: 'Analyse de covariables de survie et quantification d’incertitude.',
  },
  {
    stage: 'Gestion de flottes & Feature Engineering',
    python: 'Fenêtrage glissant NumPy/Pandas (last, mean, std, trend)',
    matlab: 'featureEnsembleDatastore & Diagnostic Feature Designer App',
    role: 'Extraction, classement par monotonicité/pronosticabilité et sélection des HI.',
  },
  {
    stage: 'Modèles de dégradation physique/stochastique',
    python: 'scipy.optimize.curve_fit (Q(k) = Q0 − a(exp(bk)−1) − ck)',
    matlab: 'exponentialDegradationModel (exponentialmdl) & wienerDegradationModel (wienermdl)',
    role: 'Suivi de trajectoire de capacité batterie ou d’indicateur de santé.',
  },
  {
    stage: 'Pronostic RUL par IA Hybride',
    python: 'TensorFlow/Keras (LSTM + Attention) + XGBoost Regressor',
    matlab: 'trainRULPredictor(), lstmLayer, selfAttentionLayer (Predictive Maintenance & DL Toolbox)',
    role: 'Apprentissage multi-capteurs de la RUL sur C-MAPSS FD001 et Batteries Li-Ion.',
  },
  {
    stage: 'Déploiement Edge Temps Réel',
    python: 'Export .keras / .json + inference CLI Python embarquée',
    matlab: 'MATLAB Coder / GPU Coder (génération de code C/C++ Edge)',
    role: 'Exécution déterministe sur passerelles IIoT, automates ou calculateurs embarqués.',
  },
];

export const Section4PdM: React.FC = () => {
  return (
    <SectionShell
      id="sec-4"
      number="04"
      title="Maintenance Prédictive (PdM) — Capteurs & Outils d’Analyse"
      subtitle="Condition Monitoring multi-physique, pipeline PHM et passerelle Python ↔ MATLAB Toolboxes"
      icon={<Radio className="w-5 h-5" />}
    >
      {/* 4 Monitoring Techs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {MONITORING_TECHS.map((tech) => (
          <div
            key={tech.name}
            className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm flex flex-col justify-between print-break-avoid"
          >
            <div>
              <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-cyan-50 border border-cyan-200 text-cyan-700 mb-3">
                {tech.icon}
              </div>
              <h3 className="font-bold text-slate-900 text-base">{tech.name}</h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {tech.desc}
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-100 text-xs font-mono text-cyan-800">
              {tech.tools}
            </div>
          </div>
        ))}
      </div>

      {/* PdM Workflow */}
      <div className="mb-8 rounded-xl bg-white border border-slate-200 p-5 shadow-sm print-break-avoid">
        <h3 className="font-bold text-slate-900 text-base mb-4">
          Workflow complet du Pronostic et de la Gestion de Santé (PHM)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-sm">
          {[
            {
              num: 'Étape 1',
              title: 'Acquisition Multi-Capteurs',
              text: 'Synchronisation des signaux (pressions, températures, vibrations, tension, R_int) et nettoyage des capteurs constants.',
            },
            {
              num: 'Étape 2',
              title: 'Health Indicators (HI)',
              text: 'Normalisation Min-Max, fenêtrage glissant (W=30 ou 15), tendances et indicateurs spectraux.',
            },
            {
              num: 'Étape 3',
              title: 'Détection & Diagnostic',
              text: 'Identification des régimes d’usure (β > 1), détection de dérive par rapport à la baseline saine.',
            },
            {
              num: 'Étape 4',
              title: 'Estimation RUL & Décision',
              text: 'Prédiction du nombre de cycles résiduels avant EOL et déclenchement conditionnel en GMAO 4.0.',
            },
          ].map((w) => (
            <div key={w.num} className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
              <div className="text-xs font-bold text-cyan-700 uppercase">{w.num}</div>
              <div className="font-bold text-slate-900 mt-0.5">{w.title}</div>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">{w.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Python vs MATLAB Bridge Table */}
      <div className="rounded-xl bg-white border border-slate-200 shadow-sm overflow-hidden print-break-avoid">
        <div className="px-5 py-3.5 bg-navy text-white flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-cyan-400" />
            <h3 className="font-bold text-sm sm:text-base">
              Tableau Passerelle : Implémentation Python (Kaggle) ↔ MATLAB Official Toolboxes
            </h3>
          </div>
          <span className="text-xs text-cyan-300 font-medium">
            Statistics &amp; ML + Predictive Maintenance Toolbox
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="px-4 py-3 text-left font-semibold">Brique méthodologique</th>
                <th className="px-4 py-3 text-left font-semibold">Notre pile Python (Open-Source)</th>
                <th className="px-4 py-3 text-left font-semibold">Équivalent officiel MATLAB</th>
                <th className="px-4 py-3 text-left font-semibold">Rôle dans le pipeline SdF / PHM</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {PYTHON_MATLAB_BRIDGE.map((row) => (
                <tr key={row.stage} className="hover:bg-slate-50/80">
                  <td className="px-4 py-3 font-semibold text-slate-900">{row.stage}</td>
                  <td className="px-4 py-3 font-mono text-xs text-cyan-900">{row.python}</td>
                  <td className="px-4 py-3 font-mono text-xs text-emerald-900">{row.matlab}</td>
                  <td className="px-4 py-3 text-slate-600">{row.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </SectionShell>
  );
};
