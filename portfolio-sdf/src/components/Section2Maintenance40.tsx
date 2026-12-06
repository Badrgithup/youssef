import React from 'react';
import { Cloud, Cpu, Database, Factory, Radio, Server } from 'lucide-react';
import { SectionShell } from './SectionShell';

const ARCH_LAYERS = [
  {
    step: '1. Terrain & Capteurs IIoT',
    icon: <Radio className="w-5 h-5" />,
    detail:
      'Accéléromètres ICP/MEMS, sondes PT100, caméras IR, capteurs courant/tension BMS, débitmètres.',
    proto: '4-20 mA, IO-Link, BLE',
  },
  {
    step: '2. Edge Computing',
    icon: <Cpu className="w-5 h-5" />,
    detail:
      'Passerelles industrielles effectuant filtrage, fenêtrage, FFT temps réel et inférence Edge légère.',
    proto: 'OPC-UA, MQTT, Modbus TCP',
  },
  {
    step: '3. Big Data / Cloud',
    icon: <Cloud className="w-5 h-5" />,
    detail:
      'Data Lake séries temporelles (InfluxDB / Timescale) stockant l’historique multi-flotte.',
    proto: 'REST API, Kafka, Parquet',
  },
  {
    step: '4. Moteur IA & PHM',
    icon: <Database className="w-5 h-5" />,
    detail:
      'Modèles LSTM-Attention + XGBoost estimant le RUL, les dérives thermiques et la criticité.',
    proto: 'TensorFlow, XGBoost, SciPy',
  },
  {
    step: '5. GMAO 4.0 & Action',
    icon: <Server className="w-5 h-5" />,
    detail:
      'Création automatique d’Ordres de Travail (OT), réservation pièces de rechange, affectation mobilité.',
    proto: 'SAP PM, Maximo, Webhooks',
  },
];

const GMAO_TOOLS = [
  {
    tool: 'SAP S/4HANA Asset Management (SAP PM)',
    target: 'Grands groupes industriels (énergie, aéronautique, chimie)',
    iiot: 'Intégration native SAP Asset Performance Management & capteurs IIoT',
    strengths: 'Couplage fort ERP/Finances/Stocks/Achats, traçabilité réglementaire complète.',
    limits: 'Déploiement complexe, coût de licence et paramétrage élevé.',
  },
  {
    tool: 'IBM Maximo Application Suite',
    target: 'Infrastructures critiques, transport, nucléaire, pétrochimie',
    iiot: 'Maximo Monitor, Health & Predict natifs avec modèles IA/anomalies',
    strengths: 'Référentiel EAM robuste, scoring santé d’actifs et intégration SIG/BIM.',
    limits: 'Courbe d’apprentissage administrateur et infrastructure conséquente.',
  },
  {
    tool: 'Fiix (Rockwell Automation)',
    target: 'PME et ETI manufacturières connectées',
    iiot: 'Connecteurs FactoryTalk, API ouverte et déclencheurs par automates PLC',
    strengths: 'Interface moderne, mise en œuvre rapide, module prédictif Fiix Foresight.',
    limits: 'Personnalisation ERP avancée moindre face à SAP ou Maximo.',
  },
  {
    tool: 'UpKeep',
    target: 'Équipes terrain agiles, sites multi-bâtiments, maintenance légère',
    iiot: 'Edge sensors plug-and-play & webhooks REST',
    strengths: 'Expérience mobile-first excellente pour techniciens, prise en main immédiate.',
    limits: 'Moins adapté aux processus d’ingénierie FMDS complexes multi-niveaux.',
  },
];

export const Section2Maintenance40: React.FC = () => {
  return (
    <SectionShell
      id="sec-2"
      number="02"
      title="Maintenance 4.0 et GMAO 4.0"
      subtitle="Architecture IIoT → Edge → Cloud → IA → GMAO et étude de cas Usine Connectée"
      icon={<Factory className="w-5 h-5" />}
    >
      {/* 5-Layer Architecture */}
      <div className="mb-8">
        <h3 className="text-lg font-bold text-slate-900 mb-3">
          Architecture de bout en bout de la Maintenance 4.0
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {ARCH_LAYERS.map((layer) => (
            <div
              key={layer.step}
              className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm flex flex-col justify-between print-break-avoid"
            >
              <div>
                <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-navy text-cyan-400 mb-2.5">
                  {layer.icon}
                </div>
                <h4 className="font-bold text-sm text-slate-900">{layer.step}</h4>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{layer.detail}</p>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-100 font-mono text-[11px] text-cyan-700 font-medium">
                {layer.proto}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* GMAO 4.0 Comparison Table */}
      <div className="mb-8 rounded-xl bg-white border border-slate-200 shadow-sm overflow-hidden print-break-avoid">
        <div className="px-5 py-3.5 bg-slate-900 text-white">
          <h3 className="font-bold text-sm sm:text-base">
            Comparatif des solutions GMAO 4.0 / EAM du marché
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="px-4 py-3 text-left font-semibold">Solution GMAO 4.0</th>
                <th className="px-4 py-3 text-left font-semibold">Cible industrielle</th>
                <th className="px-4 py-3 text-left font-semibold">Capacités IIoT &amp; IA</th>
                <th className="px-4 py-3 text-left font-semibold">Points forts</th>
                <th className="px-4 py-3 text-left font-semibold">Limites</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {GMAO_TOOLS.map((g) => (
                <tr key={g.tool} className="hover:bg-slate-50/80">
                  <td className="px-4 py-3 font-bold text-slate-900">{g.tool}</td>
                  <td className="px-4 py-3 text-slate-700">{g.target}</td>
                  <td className="px-4 py-3 text-cyan-900">{g.iiot}</td>
                  <td className="px-4 py-3 text-slate-600">{g.strengths}</td>
                  <td className="px-4 py-3 text-slate-500">{g.limits}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Connected Factory Case Study */}
      <div className="rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 shadow-md print-break-avoid">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h3 className="text-lg sm:text-xl font-bold text-cyan-300">
            Étude de cas : Usine Connectée (Siemens MindSphere &amp; Schneider Electric EcoStruxure)
          </h3>
          <span className="text-xs px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 font-medium">
            Gains exprimés en ordres de grandeur typiques
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="rounded-lg bg-slate-800/80 border border-slate-700 p-4">
            <h4 className="font-bold text-white mb-2">
              1. Siemens Insights Hub (ex-MindSphere) — Machines tournantes
            </h4>
            <p className="text-slate-300 leading-relaxed text-xs sm:text-sm">
              Acquisition multi-capteurs sur broches CNC et compresseurs (vibrations triaxiales,
              courants moteurs, températures paliers) via passerelles MindConnect (OPC-UA / S7).
              Détection spectrale d’anomalies et corrélation de dérive directement transmises à la
              GMAO pour planification d’arrêts programmés.
            </p>
          </div>

          <div className="rounded-lg bg-slate-800/80 border border-slate-700 p-4">
            <h4 className="font-bold text-white mb-2">
              2. Schneider Electric EcoStruxure Asset Advisor — Distribution &amp; Énergie
            </h4>
            <p className="text-slate-300 leading-relaxed text-xs sm:text-sm">
              Capteurs thermiques sans fil (Easergy TH110) et hygrométrie sur cellules HTA/BT,
              transformateurs et variateurs Altivar. Suivi continu des points chauds et du
              vieillissement diélectrique avec alertes prédictives avant défaut d’arc électrique.
            </p>
          </div>

          <div className="rounded-lg bg-emerald-950/60 border border-emerald-500/40 p-4">
            <h4 className="font-bold text-emerald-300 mb-2">
              3. Gains industriels observés (ordres de grandeur typiques)
            </h4>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-200 list-disc pl-4">
              <li>
                <strong>Réduction notable des arrêts non planifiés</strong> grâce au passage de la
                maintenance corrective à l’intervention ciblée sur RUL.
              </li>
              <li>
                <strong>Optimisation des coûts de maintenance et des stocks</strong> (moins de
                remplacements systématiques prématurés et de dépannages d’urgence).
              </li>
              <li>
                <strong>Allongement de la durée de vie utile</strong> et meilleure disponibilité
                globale (TRS/OEE) des lignes critiques.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </SectionShell>
  );
};
