import React, { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AlertTriangle, BatteryCharging, Image as ImageIcon, Info } from 'lucide-react';
import { batteryData } from '../../lib/dataLoader';

export const BatteryTab: React.FC = () => {
  const [showStaticPlot, setShowStaticPlot] = useState<boolean>(false);

  const mathMetrics = batteryData.metrics.mathematical_model;
  const aiMetrics = batteryData.metrics.hybrid_ai_model;
  const maeRatio = (mathMetrics.mae / aiMetrics.mae).toFixed(1);

  const capacityCurveData = useMemo(() => {
    const s = batteryData.sample_capacity_fade;
    return s.cycles.map((cycle, idx) => ({
      cycle,
      actual: s.actual_capacity[idx],
      mathFit: s.math_fit_capacity[idx],
    }));
  }, []);

  const perBatteryChartData = useMemo(() => {
    return batteryData.per_battery_test.map((b) => ({
      ...b,
      name: `Bat #${b.battery_id}`,
    }));
  }, []);

  return (
    <div className="space-y-6">
      {/* Equation & Protocol Banner */}
      <div className="rounded-xl bg-slate-900 text-white p-5 shadow-sm print-break-avoid">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2 text-cyan-300 font-bold text-base">
            <BatteryCharging className="w-5 h-5" />
            <h4>{batteryData.dataset}</h4>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-200 font-medium">
            Coupure d’observation : {(batteryData.observation_cutoff_ratio * 100).toFixed(0)} % du cycle de vie
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center mt-3">
          <div className="rounded-lg bg-slate-800 border border-slate-700 p-3.5">
            <div className="text-xs text-slate-400 uppercase font-semibold mb-1">
              Modèle Mathématique Empirique de Dégradation de Capacité
            </div>
            <div className="font-mono text-sm sm:text-base text-emerald-300 font-bold">
              {batteryData.equation}
            </div>
          </div>
          <div className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Flotte de <strong>{batteryData.num_batteries_total} cellules</strong> (
            {batteryData.num_train_batteries} entraînement / {batteryData.num_test_batteries}{' '}
            test : #19 à #25). Capacité nominale <strong>Q₀ = 2,0 Ah</strong>, seuil de fin de vie{' '}
            <strong>EOL = {batteryData.sample_capacity_fade.eol_threshold} Ah (70 % SOH)</strong>.
          </div>
        </div>
      </div>

      {/* Side-by-side KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-xl bg-white border border-amber-200 p-5 shadow-sm print-break-avoid">
          <div className="text-xs font-bold text-amber-700 uppercase">
            Baseline Physique / Empirique (Courbe Q(k) seule)
          </div>
          <h4 className="font-bold text-slate-900 text-base mt-0.5">{mathMetrics.name}</h4>
          <div className="grid grid-cols-3 gap-3 mt-4">
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500">MAE</div>
              <div className="text-xl font-extrabold text-amber-700 font-mono">
                {mathMetrics.mae.toFixed(2)}
              </div>
              <div className="text-[11px] text-slate-500">cycles</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500">RMSE</div>
              <div className="text-xl font-extrabold text-slate-900 font-mono">
                {mathMetrics.rmse.toFixed(2)}
              </div>
              <div className="text-[11px] text-slate-500">cycles</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500">R² (test n=7)</div>
              <div className="text-xl font-extrabold text-rose-700 font-mono">
                {mathMetrics.r2.toFixed(3)}
              </div>
              <div className="text-[11px] text-slate-500">très instable</div>
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-white border border-emerald-300 p-5 shadow-sm print-break-avoid">
          <div className="flex items-center justify-between">
            <div className="text-xs font-bold text-emerald-700 uppercase">
              Approche Multi-Capteurs (6 variables)
            </div>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">
              Erreur MAE ÷ {maeRatio}
            </span>
          </div>
          <h4 className="font-bold text-slate-900 text-base mt-0.5">{aiMetrics.name}</h4>
          <div className="grid grid-cols-3 gap-3 mt-4">
            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200">
              <div className="text-xs text-emerald-800">MAE</div>
              <div className="text-xl font-extrabold text-emerald-700 font-mono">
                {aiMetrics.mae.toFixed(2)}
              </div>
              <div className="text-[11px] text-emerald-700">cycles</div>
            </div>
            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200">
              <div className="text-xs text-emerald-800">RMSE</div>
              <div className="text-xl font-extrabold text-emerald-900 font-mono">
                {aiMetrics.rmse.toFixed(2)}
              </div>
              <div className="text-[11px] text-emerald-700">cycles</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500">R² (test n=7)</div>
              <div className="text-xl font-extrabold text-amber-700 font-mono">
                {aiMetrics.r2.toFixed(3)}
              </div>
              <div className="text-[11px] text-slate-500">voir note ci-dessous</div>
            </div>
          </div>
        </div>
      </div>

      {/* Honest Caution Note on Negative R2 */}
      <div className="rounded-xl bg-amber-50 border border-amber-300 p-4 text-xs sm:text-sm text-amber-950 flex items-start gap-3 print-break-avoid">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <strong>Lecture scientifique transparente du R² négatif :</strong> Sur le jeu de test (
          <strong>n = 7 batteries</strong>), les durées de vie résiduelles réelles sont très
          regroupées dans une plage étroite de <strong>74 à 98 cycles</strong> (variance
          extrêmement faible au dénominateur du R²). Dès lors, même une erreur modérée rend
          mathématiquement R² &lt; 0 ({aiMetrics.r2.toFixed(3)} pour l’IA contre{' '}
          {mathMetrics.r2.toFixed(3)} pour le modèle mathématique). Les métriques physiques de
          référence restent donc le <strong>MAE (14,22 vs 143,57 cycles — réduction d’un facteur ~{maeRatio}×)</strong>{' '}
          et le <strong>RMSE (16,88 vs 192,98 cycles)</strong>.
        </div>
      </div>

      {/* 2 Interactive Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Capacity Fade */}
        <div className="rounded-xl bg-white border border-slate-200 p-4 sm:p-5 shadow-sm print-break-avoid">
          <h4 className="font-bold text-slate-900 text-sm sm:text-base mb-1">
            1. Dégradation de Capacité (Batterie Test #{batteryData.sample_capacity_fade.battery_id})
          </h4>
          <p className="text-xs text-slate-500 mb-4">
            Axe Y borné à [1,0 ; 2,1] Ah pour la lisibilité (l’exponentielle mathématique plonge sous 0 après EOL)
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={capacityCurveData}
                margin={{ top: 12, right: 16, left: 0, bottom: 16 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis
                  dataKey="cycle"
                  type="number"
                  domain={[0, 165]}
                  tick={{ fontSize: 11 }}
                  label={{ value: 'Cycles', position: 'insideBottom', offset: -8, fontSize: 11 }}
                />
                <YAxis
                  domain={[1.0, 2.1]}
                  allowDataOverflow
                  tick={{ fontSize: 11 }}
                  label={{ value: 'Capacité (Ah)', angle: -90, position: 'insideLeft', fontSize: 11 }}
                />
                <Tooltip
                  formatter={(v: number) => `${v.toFixed(4)} Ah`}
                  labelFormatter={(l) => `Cycle ${l}`}
                />
                <Legend verticalAlign="top" height={32} wrapperStyle={{ fontSize: '12px' }} />
                <ReferenceLine
                  x={batteryData.sample_capacity_fade.cutoff_cycle}
                  stroke="#0F172A"
                  strokeDasharray="4 4"
                  label={{
                    value: `Coupure k=${batteryData.sample_capacity_fade.cutoff_cycle}`,
                    position: 'top',
                    fontSize: 10,
                  }}
                />
                <ReferenceLine
                  y={batteryData.sample_capacity_fade.eol_threshold}
                  stroke="#EF4444"
                  strokeDasharray="4 4"
                  label={{
                    value: `Seuil EOL (${batteryData.sample_capacity_fade.eol_threshold} Ah)`,
                    position: 'insideBottomRight',
                    fontSize: 10,
                    fill: '#DC2626',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="actual"
                  name="Capacité réelle mesurée"
                  stroke="#06B6D4"
                  strokeWidth={2.2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="mathFit"
                  name="Ajustement modèle mathématique"
                  stroke="#F59E0B"
                  strokeWidth={2.2}
                  strokeDasharray="5 3"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Per-battery comparison */}
        <div className="rounded-xl bg-white border border-slate-200 p-4 sm:p-5 shadow-sm print-break-avoid">
          <h4 className="font-bold text-slate-900 text-sm sm:text-base mb-1">
            2. RUL Réel vs. Mathématique vs. IA Hybride par batterie test
          </h4>
          <p className="text-xs text-slate-500 mb-4">
            Sur #20, #24 et #25, l’extrapolation mathématique à 50 % diverge jusqu’au plafond (294–399 cycles)
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={perBatteryChartData}
                margin={{ top: 10, right: 12, left: 0, bottom: 16 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis
                  tick={{ fontSize: 11 }}
                  label={{ value: 'RUL (cycles)', angle: -90, position: 'insideLeft', fontSize: 11 }}
                />
                <Tooltip />
                <Legend verticalAlign="top" height={32} wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="true_rul" name="RUL Réel" fill="#0F172A" radius={[3, 3, 0, 0]} />
                <Bar
                  dataKey="math_pred"
                  name="Modèle Mathématique"
                  fill="#F59E0B"
                  radius={[3, 3, 0, 0]}
                />
                <Bar
                  dataKey="ai_pred"
                  name="Hybride IA (LSTM+XGB)"
                  fill="#10B981"
                  radius={[3, 3, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Per-Battery Table */}
      <div className="rounded-xl bg-white border border-slate-200 shadow-sm overflow-hidden print-break-avoid">
        <div className="px-5 py-3.5 bg-slate-900 text-white">
          <h4 className="font-bold text-sm sm:text-base">
            Détail des erreurs par batterie de test (#19 à #25)
          </h4>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="px-4 py-3 text-left font-semibold">Batterie</th>
                <th className="px-4 py-3 text-right font-semibold">RUL Réel</th>
                <th className="px-4 py-3 text-right font-semibold">Préd. Mathématique</th>
                <th className="px-4 py-3 text-right font-semibold">Erreur Abs. Math</th>
                <th className="px-4 py-3 text-right font-semibold">Préd. IA Hybride</th>
                <th className="px-4 py-3 text-right font-semibold">Erreur Abs. IA</th>
                <th className="px-4 py-3 text-left font-semibold">Diagnostic</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {batteryData.per_battery_test.map((b) => {
                const isDivergent = b.math_pred >= 250;
                return (
                  <tr key={b.battery_id} className="hover:bg-slate-50/80">
                    <td className="px-4 py-2.5 font-bold text-slate-900">Batterie #{b.battery_id}</td>
                    <td className="px-4 py-2.5 text-right font-mono">{b.true_rul.toFixed(0)}</td>
                    <td className="px-4 py-2.5 text-right font-mono text-amber-800">
                      {b.math_pred.toFixed(0)}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono">{b.math_abs_err.toFixed(1)}</td>
                    <td className="px-4 py-2.5 text-right font-mono font-bold text-emerald-700">
                      {b.ai_pred.toFixed(2)}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono font-semibold text-emerald-700">
                      {b.ai_abs_err.toFixed(2)}
                    </td>
                    <td className="px-4 py-2.5">
                      {isDivergent ? (
                        <span className="inline-block px-2 py-0.5 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 border border-rose-200">
                          Extrapolation divergente (Math)
                        </span>
                      ) : (
                        <span className="inline-block px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                          Convergence nominale
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Engineering Synthesis */}
      <div className="rounded-xl bg-cyan-50/60 border border-cyan-200 p-5 text-sm text-slate-800 flex items-start gap-3 print-break-avoid">
        <Info className="w-5 h-5 text-cyan-700 shrink-0 mt-0.5" />
        <div>
          <h4 className="font-bold text-slate-900 mb-1">
            Synthèse d’ingénierie : Complémentarité Modèle Mathématique vs. IA Hybride
          </h4>
          <p className="leading-relaxed">
            À mi-vie (50 % des cycles), la courbe de capacité Q(k) seule est encore peu courbée et
            bruitée : l’ajustement exponentiel-linéaire devient mal conditionné et diverge sur les
            batteries #20, #24 et #25. À l’inverse, notre modèle hybride{' '}
            <strong>LSTM-Attention + XGBoost</strong> exploite conjointement les 6 capteurs (
            <span className="font-mono text-xs">
              voltage_mean, temp_mean, temp_max, internal_resistance, discharge_time, capacity
            </span>
            ), capturant la montée précoce de résistance interne et les dérives thermiques pour
            stabiliser l’erreur moyenne à <strong>{aiMetrics.mae.toFixed(2)} cycles</strong>. Le
            modèle physique reste toutefois précieux en phase d’amorçage (« cold start » sans flotte
            historique) et pour l’interprétabilité physique.
          </p>
        </div>
      </div>

      {/* Static Backup Plot Toggle */}
      <div className="no-print">
        <button
          type="button"
          onClick={() => setShowStaticPlot((v) => !v)}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 shadow-sm transition"
        >
          <ImageIcon className="w-4 h-4 text-cyan-700" />
          {showStaticPlot
            ? 'Masquer la figure statique Kaggle (Batteries)'
            : 'Afficher la figure statique de référence Kaggle (battery_math_vs_ai.png)'}
        </button>
        {showStaticPlot && (
          <div className="mt-3 rounded-xl bg-white border border-slate-200 p-3 shadow-sm">
            <img
              src="./plots/battery_math_vs_ai.png"
              alt="Modèle Mathématique vs IA Hybride Batteries Li-Ion"
              className="w-full max-w-4xl mx-auto rounded-lg"
            />
          </div>
        )}
      </div>
    </div>
  );
};
