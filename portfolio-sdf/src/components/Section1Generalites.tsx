import React from 'react';
import { BookOpen, Shield, Wrench, ArrowRight } from 'lucide-react';
import { SectionShell } from './SectionShell';

const EVOLUTION_STEPS = [
  {
    era: 'Maintenance 1.0',
    title: 'Réactive (Corrective)',
    desc: 'Intervention subie après rupture ou arrêt critique (« Run-to-Failure »). Coûts élevés d’arrêts non planifiés.',
    badge: 'bg-rose-100 text-rose-800 border-rose-200',
  },
  {
    era: 'Maintenance 2.0',
    title: 'Préventive Systématique',
    desc: 'Remplacements planifiés à intervalles calendaires ou horaires fixes, parfois prématurés.',
    badge: 'bg-amber-100 text-amber-800 border-amber-200',
  },
  {
    era: 'Maintenance 3.0',
    title: 'Conditionnelle (CBM)',
    desc: 'Surveillance périodique ou continue de paramètres physiques (vibrations, température, huile) avec seuils d’alarme.',
    badge: 'bg-cyan-100 text-cyan-800 border-cyan-200',
  },
  {
    era: 'Maintenance 4.0',
    title: 'Prédictive & Prescriptive',
    desc: 'Capteurs IIoT + IA hybride estimant la RUL et recommandant automatiquement l’action optimale en GMAO 4.0.',
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  },
];

const STRATEGY_ROWS = [
  {
    type: 'Corrective Palliative',
    trigger: 'Défaillance partielle ou totale',
    principle: 'Dépannage provisoire permettant la remise en fonction rapide avant réparation définitive.',
    cost: 'Faible à court terme, élevé si récurrent',
    risk: 'Élevé (dégradation secondaire)',
    example: 'Pontage temporaire d’un capteur redondant ou serrage d’urgence.',
  },
  {
    type: 'Corrective Curative',
    trigger: 'Panne avérée / casse',
    principle: 'Réparation complète ou échange standard restaurant l’état spécifié initial.',
    cost: 'Très élevé (urgence + perte de production)',
    risk: 'Critique (arrêt brutal, sécurité)',
    example: 'Remplacement d’un roulement grippé après blocage d’arbre.',
  },
  {
    type: 'Préventive Systématique',
    trigger: 'Échéancier fixe (heures, cycles)',
    principle: 'Intervention programmée selon la loi de vie moyenne (MTBF) sans mesure d’état.',
    cost: 'Moyen à élevé (sur-maintenance possible)',
    risk: 'Faible mais défauts aléatoires non couverts',
    example: 'Vidange et changement de filtres toutes les 2 000 h.',
  },
  {
    type: 'Préventive Conditionnelle',
    trigger: 'Franchissement d’un seuil (ISO 10816…)',
    principle: 'Décision déclenchée par une dérive mesurée (RMS vibratoire, ΔT infrarouge).',
    cost: 'Modéré (capteurs + inspections ciblées)',
    risk: 'Maîtrisé si fréquence d’échantillonnage adaptée',
    example: 'Graissage ou alignement déclenché dès dépassement de 4,5 mm/s RMS.',
  },
  {
    type: 'Prédictive (PdM / PHM)',
    trigger: 'Pronostic RUL < seuil critique',
    principle: 'Modèles statistiques/IA modélisant la trajectoire de dégradation pour anticiper l’EOL.',
    cost: 'Optimal sur le cycle de vie (LCC)',
    risk: 'Très faible (anticipation de fenêtre d’arrêt)',
    example: 'Planification dépose turboréacteur C-MAPSS quand RUL prédit < 25 cycles.',
  },
  {
    type: 'Prescriptive (4.0)',
    trigger: 'Simulation Jumeau Numérique + IA',
    principle: 'Recommandation automatisée d’actions (réduction de charge, commande pièce, OT GMAO).',
    cost: 'Minimisé globalement (énergie + prod + maint.)',
    risk: 'Minimal (décision multicritère temps réel)',
    example: 'Délestage automatique d’un pack batterie vieillissant et ordre de permutation.',
  },
];

export const Section1Generalites: React.FC = () => {
  return (
    <SectionShell
      id="sec-1"
      number="01"
      title="Généralités sur la Maintenance Industrielle"
      subtitle="Évolution historique, typologie normative NF EN 13306, ISO 55000 et fondements mathématiques FMDS"
      icon={<Wrench className="w-5 h-5" />}
    >
      {/* Historical Evolution */}
      <div className="mb-8">
        <h3 className="text-lg font-bold text-slate-900 mb-3">
          Évolution historique des paradigmes de maintenance (1.0 → 4.0)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {EVOLUTION_STEPS.map((step, i) => (
            <div
              key={step.era}
              className="relative rounded-xl bg-white border border-slate-200 p-4 shadow-sm flex flex-col justify-between print-break-avoid"
            >
              <div>
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold border ${step.badge}`}
                >
                  {step.era}
                </span>
                <h4 className="mt-2.5 font-bold text-slate-900 text-base">{step.title}</h4>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
              {i < EVOLUTION_STEPS.length - 1 && (
                <ArrowRight className="hidden lg:block w-4 h-4 text-cyan-500 absolute -right-3 top-1/2 -translate-y-1/2 bg-slate-50 rounded-full z-10" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Strategy Comparison Table */}
      <div className="mb-8 rounded-xl bg-white border border-slate-200 shadow-sm overflow-hidden print-break-avoid">
        <div className="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between">
          <h3 className="font-bold text-sm sm:text-base">
            Tableau comparatif des stratégies de maintenance (NF EN 13306 &amp; PdM 4.0)
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="px-4 py-3 text-left font-semibold">Type de maintenance</th>
                <th className="px-4 py-3 text-left font-semibold">Fait générateur</th>
                <th className="px-4 py-3 text-left font-semibold">Principe opératoire</th>
                <th className="px-4 py-3 text-left font-semibold">Coût / Risque</th>
                <th className="px-4 py-3 text-left font-semibold">Exemple industriel</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {STRATEGY_ROWS.map((row) => (
                <tr key={row.type} className="hover:bg-slate-50/80">
                  <td className="px-4 py-3 font-semibold text-slate-900 whitespace-nowrap">
                    {row.type}
                  </td>
                  <td className="px-4 py-3 text-slate-700">{row.trigger}</td>
                  <td className="px-4 py-3 text-slate-600">{row.principle}</td>
                  <td className="px-4 py-3 text-slate-700">
                    <div>
                      <span className="font-medium">Coût :</span> {row.cost}
                    </div>
                    <div className="text-xs text-slate-500">
                      <span className="font-medium">Risque :</span> {row.risk}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{row.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Standards + FMDS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm print-break-avoid">
          <div className="flex items-center gap-2 text-cyan-700 font-bold text-base mb-3">
            <BookOpen className="w-5 h-5" />
            <h3>Normes &amp; Référentiels de Maintenance</h3>
          </div>
          <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
              <div className="font-bold text-slate-900">
                ISO 55000 / 55001 / 55002 — Management des Actifs (Asset Management)
              </div>
              <p className="mt-1">
                Aligne la politique de maintenance sur les objectifs stratégiques de l’entreprise en
                optimisant le compromis <strong>Coût Global de Possession (LCC)</strong>,{' '}
                <strong>Performance</strong> et <strong>Risque</strong> sur l’ensemble du cycle de
                vie des équipements critiques.
              </p>
            </div>
            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
              <div className="font-bold text-slate-900">
                AFNOR / NF EN 13306 — Terminologie &amp; Indicateurs de Maintenance
              </div>
              <p className="mt-1">
                Norme européenne définissant rigoureusement les concepts de défaillance, mode de
                défaillance, maintenance corrective, préventive (systématique, conditionnelle,
                prévisionnelle) et les temps caractéristiques (TBF, TTR, temps d’indisponibilité).
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm print-break-avoid">
          <div className="flex items-center gap-2 text-emerald-700 font-bold text-base mb-3">
            <Shield className="w-5 h-5" />
            <h3>Synthèse des Indices FMDS (RAMS)</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="p-3.5 rounded-lg bg-cyan-50/70 border border-cyan-200">
              <div className="font-bold text-cyan-950">F — Fiabilité R(t)</div>
              <div className="font-mono text-xs text-cyan-800 my-1">
                R(t) = P(T &gt; t) = exp(−∫ h(u) du)
              </div>
              <p className="text-xs text-slate-700">
                Aptitude à accomplir une fonction requise sur [0, t]. Caractérisée par le{' '}
                <strong>MTTF</strong> ou le <strong>MTBF</strong>.
              </p>
            </div>

            <div className="p-3.5 rounded-lg bg-emerald-50/70 border border-emerald-200">
              <div className="font-bold text-emerald-950">M — Maintenabilité M(t)</div>
              <div className="font-mono text-xs text-emerald-800 my-1">
                M(t) = P(T_rép ≤ t) ; μ = 1 / MTTR
              </div>
              <p className="text-xs text-slate-700">
                Aptitude d’un bien à être maintenu ou rétabli dans un état spécifié dans un délai
                donné (diagnostic, accessibilité, outillage).
              </p>
            </div>

            <div className="p-3.5 rounded-lg bg-slate-900 text-white border border-slate-700">
              <div className="font-bold text-cyan-300">D — Disponibilité A</div>
              <div className="font-mono text-xs text-emerald-300 my-1">
                A = MTBF / (MTBF + MTTR)
              </div>
              <p className="text-xs text-slate-300">
                Probabilité d’être en état d’assurer sa fonction à un instant donné. Combine
                fiabilité et maintenabilité.
              </p>
            </div>

            <div className="p-3.5 rounded-lg bg-amber-50/70 border border-amber-200">
              <div className="font-bold text-amber-950">S — Sécurité S(t)</div>
              <div className="font-mono text-xs text-amber-800 my-1">
                AMDEC • Arbres de défaillance • SIL
              </div>
              <p className="text-xs text-slate-700">
                Aptitude à éviter l’apparition d’événements critiques ou catastrophiques pour les
                personnes, les biens et l’environnement.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
};
