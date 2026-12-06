import React from 'react';
import { CheckCircle2, Gauge, Grid, Layers, Repeat } from 'lucide-react';
import { SectionShell } from './SectionShell';

const LEAN_PILLARS = [
  {
    title: 'TPM (Total Productive Maintenance)',
    icon: <Gauge className="w-5 h-5" />,
    accent: 'border-cyan-200 bg-cyan-50/50 text-cyan-800',
    points: [
      'Implication des opérateurs dans la maintenance autonome de 1er niveau (nettoyage, serrage, inspection).',
      'Pilotage par le TRS / OEE = Disponibilité × Performance × Qualité.',
      'Chasse aux 6 grosses pertes : pannes, réglages, micro-arrêts, sous-vitesse, rebuts, démarrages.',
    ],
  },
  {
    title: 'Méthode 5S en Atelier & Terrain',
    icon: <Grid className="w-5 h-5" />,
    accent: 'border-emerald-200 bg-emerald-50/50 text-emerald-800',
    points: [
      'Seiri (Trier/Supprimer l’inutile) & Seiton (Situer l’outillage critique au plus près de la ligne).',
      'Seiso (Nettoyer pour révéler les fuites et fissures naissantes).',
      'Seiketsu (Standardiser les gammes visuelles) & Shitsuke (Auditer et pérenniser la discipline).',
    ],
  },
  {
    title: 'RCM / MBF (Maintenance Basée sur la Fiabilité)',
    icon: <Layers className="w-5 h-5" />,
    accent: 'border-amber-200 bg-amber-50/50 text-amber-800',
    points: [
      'Analyse fonctionnelle et AMDEC / FMECA hiérarchisant les modes par criticité C = F × G × D.',
      'Choix rationnel entre prédictif, systématique, conditionnel ou run-to-failure selon la criticité.',
      'Suppression des tâches préventives sans valeur ajoutée qui génèrent de la mortalité infantile.',
    ],
  },
  {
    title: 'Lean Six Sigma (DMAIC)',
    icon: <Repeat className="w-5 h-5" />,
    accent: 'border-slate-300 bg-slate-100/70 text-slate-800',
    points: [
      'Define & Measure : cartographier les temps de diagnostic et les causes racines de MTTR élevé.',
      'Analyze : diagramme d’Ishikawa, Pareto des pannes et capabilité des processus.',
      'Improve & Control : standardiser les kits d’intervention et verrouiller les gains sous cartes de contrôle.',
    ],
  },
];

export const Section3Lean: React.FC = () => {
  return (
    <SectionShell
      id="sec-3"
      number="03"
      title="Lean Maintenance"
      subtitle="Élimination des gaspillages (Muda), fiabilisation des interventions et maximisation du TRS / OEE"
      icon={<CheckCircle2 className="w-5 h-5" />}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-7">
        {LEAN_PILLARS.map((pillar) => (
          <div
            key={pillar.title}
            className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm print-break-avoid"
          >
            <div className="flex items-center gap-3 mb-3">
              <span
                className={`inline-flex items-center justify-center w-10 h-10 rounded-lg border ${pillar.accent}`}
              >
                {pillar.icon}
              </span>
              <h3 className="font-bold text-slate-900 text-base sm:text-lg">{pillar.title}</h3>
            </div>
            <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5 leading-relaxed">
              {pillar.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Concrete Optimization Example */}
      <div className="rounded-xl bg-white border-l-4 border-l-emerald-500 border border-slate-200 p-5 shadow-sm print-break-avoid">
        <h3 className="font-bold text-slate-900 text-base mb-2">
          Exemple concret d’optimisation industrielle : Couplage 5S + SMED + TPM
        </h3>
        <p className="text-sm text-slate-700 leading-relaxed mb-3">
          Sur une ligne de conditionnement automatisée pénalisée par des micro-arrêts fréquents et
          des temps de remise en état élevés (MTTR), l’application conjointe de trois leviers Lean
          transforme la performance opérationnelle :
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
            <div className="font-bold text-cyan-800">1. Chantier 5S « Point d’usage »</div>
            <p className="text-xs text-slate-600 mt-1">
              Servantes dédiées et étiquetage visuel au pied de la machine : suppression des
              déplacements inutiles de recherche d’outillage et de pièces courantes.
            </p>
          </div>
          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
            <div className="font-bold text-emerald-800">2. SMED Maintenance</div>
            <p className="text-xs text-slate-600 mt-1">
              Externalisation de la préparation des kits et connecteurs rapides (détrompeurs) pour
              convertir les opérations d’arrêt machine en tâches préparées hors ligne.
            </p>
          </div>
          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
            <div className="font-bold text-amber-800">3. Auto-maintenance TPM</div>
            <p className="text-xs text-slate-600 mt-1">
              Check-list visuelle de début de poste (pression pneumatique, capteurs photoélectriques,
              guidages) éliminant les micro-arrêts répétitifs et relevant durablement le TRS/OEE.
            </p>
          </div>
        </div>
      </div>
    </SectionShell>
  );
};
