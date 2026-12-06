import React from 'react';
import { Award, Cpu, Layers, Rocket, ShieldCheck } from 'lucide-react';
import { SectionShell } from './SectionShell';
import { batteryData, cmapssData, fmdsData, getBestEnsembleRow } from '../lib/dataLoader';

export const Section7Conclusion: React.FC = () => {
  const bestRow = getBestEnsembleRow(cmapssData);

  return (
    <SectionShell
      id="sec-7"
      number="07"
      title="Conclusion & Perspectives Futures"
      subtitle="Bilan de l’approche hybride Statistique FMDS + IA et feuille de route vers les Jumeaux Numériques"
      icon={<Rocket className="w-5 h-5" />}
    >
      {/* Synthesis of technical contributions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm print-break-avoid">
          <div className="inline-flex items-center gap-2 text-cyan-700 font-bold text-sm mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>1. Socle Statistique FMDS</span>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            L’analyse de survie sur C-MAPSS FD001 établit formellement le régime d’usure (Weibull
            MV β = <strong>{fmdsData.weibull_mle.beta_shape.toFixed(2)}</strong>, η ={' '}
            <strong>{fmdsData.weibull_mle.eta_scale.toFixed(2)} cycles</strong>, MTTF ={' '}
            <strong>{fmdsData.weibull_mle.mttf_cycles.toFixed(2)}</strong>) et valorise les{' '}
            {fmdsData.n_censored_test} moteurs censurés à droite via Kaplan-Meier et Nelson-Aalen.
          </p>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm print-break-avoid">
          <div className="inline-flex items-center gap-2 text-emerald-700 font-bold text-sm mb-2">
            <Cpu className="w-4 h-4" />
            <span>2. Pronostic Aéronautique &amp; Énergie</span>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            L’architecture hybride{' '}
            <span className="font-mono text-xs font-semibold">{bestRow.model}</span> atteint un
            Ensemble RMSE de <strong>{bestRow.ensemble_rmse.toFixed(2)} cycles</strong> sur NASA
            C-MAPSS et réduit le MAE sur batteries Li-Ion de{' '}
            <strong>{batteryData.metrics.mathematical_model.mae.toFixed(2)}</strong> à{' '}
            <strong>{batteryData.metrics.hybrid_ai_model.mae.toFixed(2)} cycles</strong>.
          </p>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm print-break-avoid">
          <div className="inline-flex items-center gap-2 text-amber-700 font-bold text-sm mb-2">
            <Award className="w-4 h-4" />
            <span>3. Déploiement &amp; Impact Industriel</span>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            Couplés à la GMAO 4.0, aux démarches Lean Maintenance (TPM, 5S, RCM) et au SMÉ ISO
            50001, ces indicateurs RUL transforment la donnée capteur brute en décisions
            opérationnelles fiables, sûres et économes en énergie.
          </p>
        </div>
      </div>

      {/* Roadmap towards Digital Twin & Prescriptive Maintenance */}
      <div className="rounded-xl bg-navy text-white p-6 shadow-md print-break-avoid">
        <div className="flex items-center gap-2 text-cyan-300 font-bold text-lg mb-4">
          <Layers className="w-5 h-5" />
          <h3>Feuille de route vers les Jumeaux Numériques &amp; la Maintenance Prescriptive</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="rounded-lg bg-slate-800/85 border border-slate-700 p-4">
            <div className="text-xs font-bold text-cyan-400 uppercase mb-1">
              Horizon Court Terme — Edge AI
            </div>
            <h4 className="font-bold text-white mb-1.5">Inférence embarquée &amp; Quantification d’incertitude</h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Déploiement des modèles légers (<span className="font-mono">demo_inference.py</span> /
              génération C++ Edge) directement sur passerelles IIoT, enrichis d’intervalles de
              confiance (Quantile Regression / Conformal Prediction) autour du RUL.
            </p>
          </div>

          <div className="rounded-lg bg-slate-800/85 border border-slate-700 p-4">
            <div className="text-xs font-bold text-emerald-400 uppercase mb-1">
              Horizon Moyen Terme — Jumeau Numérique
            </div>
            <h4 className="font-bold text-white mb-1.5">Modèles Hybrides Physique + IA (PINN)</h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Couplage bidirectionnel entre modèles multi-physiques (Simulink / Simscape, lois
              électrochimiques et thermiques) et réseaux LSTM-Attention pour calibrer en temps réel
              la dérive des paramètres physiques internes.
            </p>
          </div>

          <div className="rounded-lg bg-slate-800/85 border border-slate-700 p-4">
            <div className="text-xs font-bold text-amber-400 uppercase mb-1">
              Horizon Cible — Maintenance Prescriptive
            </div>
            <h4 className="font-bold text-white mb-1.5">Ordonnancement autonome GMAO 4.0</h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Simulation automatique de scénarios « What-If » (délestage de puissance, permutation
              de redondance, fenêtre optimale d’arrêt) minimisant simultanément le risque de panne,
              le coût de maintenance et les IPE énergétiques ISO 50001.
            </p>
          </div>
        </div>
      </div>
    </SectionShell>
  );
};
