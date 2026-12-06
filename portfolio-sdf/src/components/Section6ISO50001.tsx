import React from 'react';
import { BatteryCharging, CheckSquare, Compass, RefreshCw, Zap } from 'lucide-react';
import { SectionShell } from './SectionShell';

const PDCA_STEPS = [
  {
    phase: 'P — Plan (Planifier)',
    color: 'border-cyan-200 bg-cyan-50/50 text-cyan-900',
    badge: 'bg-cyan-600 text-white',
    items: [
      'Revue énergétique : cartographie des Usages Énergétiques Significatifs (UES).',
      'Établissement de la Situation Énergétique de Référence (SER / EnB).',
      'Définition des Indicateurs de Performance Énergétique (IPE / EnPI) : kWh/unité, rendement moteur.',
      'Fixation d’objectifs, cibles et plans d’action associés à la maintenance.',
    ],
  },
  {
    phase: 'D — Do (Mettre en œuvre)',
    color: 'border-emerald-200 bg-emerald-50/50 text-emerald-900',
    badge: 'bg-emerald-600 text-white',
    items: [
      'Déploiement de la télé-relève IIoT (puissance active, cos φ, température, courant BMS).',
      'Maîtrise opérationnelle des équipements UES et critères d’achat éco-énergétiques (moteurs IE4/IE5).',
      'Sensibilisation des équipes maintenance et production aux dérives énergétiques.',
    ],
  },
  {
    phase: 'C — Check (Vérifier)',
    color: 'border-amber-200 bg-amber-50/50 text-amber-900',
    badge: 'bg-amber-500 text-slate-950',
    items: [
      'Comparaison continue des IPE mesurés face à la SER normalisée.',
      'Détection précoce des surconsommations anormales par modèles IA/statistiques.',
      'Audits internes du Système de Management de l’Énergie (SMÉ) et évaluation de conformité.',
    ],
  },
  {
    phase: 'A — Act (Améliorer)',
    color: 'border-slate-300 bg-slate-100/80 text-slate-900',
    badge: 'bg-navy text-white',
    items: [
      'Déclenchement d’actions correctives en GMAO (lignage laser, décrassage, équilibrage).',
      'Revue de direction et réajustement périodique de la SER après travaux majeurs.',
      'Ancrage durable des économies d’énergie dans les standards de maintenance prédictive.',
    ],
  },
];

export const Section6ISO50001: React.FC = () => {
  return (
    <SectionShell
      id="sec-6"
      number="06"
      title="Management Énergétique & Norme ISO 50001"
      subtitle="Cycle PDCA du SMÉ, Indicateurs IPE/SER et couplage avec la Maintenance 4.0 et le SOH des batteries"
      icon={<Zap className="w-5 h-5" />}
    >
      {/* PDCA Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {PDCA_STEPS.map((step) => (
          <div
            key={step.phase}
            className={`rounded-xl border p-4 shadow-sm print-break-avoid ${step.color}`}
          >
            <span className={`inline-block px-2.5 py-0.5 rounded-md text-xs font-bold ${step.badge}`}>
              {step.phase}
            </span>
            <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc pl-4 leading-relaxed">
              {step.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Concrete link Maintenance 4.0 <-> ISO 50001 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm print-break-avoid">
          <div className="flex items-center gap-2 text-cyan-800 font-bold text-base mb-2.5">
            <RefreshCw className="w-5 h-5" />
            <h3>Détection des surconsommations par Maintenance 4.0</h3>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed mb-3">
            La dégradation mécanique précède ou s’accompagne presque toujours d’une signature
            énergétique mesurable :
          </p>
          <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
            <li>
              <strong>Frottements de roulements &amp; désalignements :</strong> hausse du couple
              résistant, élévation du courant absorbé et dérive thermique détectées sur les IPE de
              ligne.
            </li>
            <li>
              <strong>Encrassement d’échangeurs &amp; filtres :</strong> augmentation de la perte de
              charge et surconsommation des groupes motopompes/compresseurs.
            </li>
            <li>
              <strong>Fuites d’air comprimé :</strong> repérées par contrôle ultrasonore et suivi
              du débit nocturne hors production par rapport à la SER.
            </li>
          </ul>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm print-break-avoid">
          <div className="flex items-center gap-2 text-emerald-700 font-bold text-base mb-2.5">
            <BatteryCharging className="w-5 h-5" />
            <h3>Optimisation énergétique &amp; SOH des Batteries Li-Ion</h3>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed mb-3">
            Dans les micro-réseaux industriels et systèmes de stockage stationnaire (BESS), le
            pronostic PHM des batteries Li-Ion s’intègre directement au SMÉ ISO 50001 :
          </p>
          <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
            <li>
              <strong>Maîtrise des pertes Joule (R_int · I²) :</strong> le suivi de la résistance
              interne et des pics thermiques (<em>temp_max</em>) permet de limiter les régimes de
              charge agressifs sur les cellules vieillissantes.
            </li>
            <li>
              <strong>Arbitrage EOL &amp; Seconde Vie :</strong> l’anticipation fiable du passage
              sous 70 % SOH (1,4 Ah) prépare le basculement vers des usages stationnaires à faible
              courant, prolongeant la rentabilité énergétique globale de l’actif.
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-6 rounded-xl bg-slate-900 text-slate-200 p-4 text-xs sm:text-sm flex flex-wrap items-center justify-between gap-3 print-break-avoid">
        <div className="flex items-center gap-2">
          <Compass className="w-5 h-5 text-cyan-400 shrink-0" />
          <span>
            <strong>Synergie normative :</strong> ISO 55000 (intégrité et coût de cycle de vie des
            actifs) + ISO 50001 (efficience énergétique PDCA) convergent via une même plateforme IIoT.
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-emerald-300 font-semibold">
          <CheckSquare className="w-4 h-4" />
          Double dividende : Fiabilité + Sobriété
        </span>
      </div>
    </SectionShell>
  );
};
