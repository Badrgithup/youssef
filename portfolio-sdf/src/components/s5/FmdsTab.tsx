import React, { useMemo, useState } from 'react';
import {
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
import { Activity, AlertCircle, Image as ImageIcon, RotateCcw, Sliders } from 'lucide-react';
import { fmdsData } from '../../lib/dataLoader';
import {
  getBathtubPhase,
  weibullHazard,
  weibullMttf,
  weibullSurvival,
} from '../../lib/weibull';

export const FmdsTab: React.FC = () => {
  const [beta, setBeta] = useState<number>(Number(fmdsData.weibull_mle.beta_shape.toFixed(2)));
  const [eta, setEta] = useState<number>(Math.round(fmdsData.weibull_mle.eta_scale));
  const [showStaticPlot, setShowStaticPlot] = useState<boolean>(false);

  // Merge time grids cleanly without altering raw JSON numbers
  const survivalData = useMemo(() => {
    const map = new Map<
      number,
      { t: number; weibull_R?: number; km_R?: number; fh_R?: number }
    >();

    fmdsData.weibull_curves.t.forEach((t, idx) => {
      const existing = map.get(t) ?? { t };
      existing.weibull_R = fmdsData.weibull_curves.survival_R_t[idx];
      map.set(t, existing);
    });

    fmdsData.kaplan_meier_nelson_aalen.t.forEach((t, idx) => {
      const existing = map.get(t) ?? { t };
      existing.km_R = fmdsData.kaplan_meier_nelson_aalen.survival_KM[idx];
      existing.fh_R = fmdsData.kaplan_meier_nelson_aalen.survival_FH[idx];
      map.set(t, existing);
    });

    return Array.from(map.values()).sort((a, b) => a.t - b.t);
  }, []);

  const hazardData = useMemo(() => {
    const map = new Map<
      number,
      { t: number; na_H?: number; weibull_h?: number }
    >();

    fmdsData.kaplan_meier_nelson_aalen.t.forEach((t, idx) => {
      const existing = map.get(t) ?? { t };
      existing.na_H = fmdsData.kaplan_meier_nelson_aalen.cum_hazard_NA[idx];
      map.set(t, existing);
    });

    fmdsData.weibull_curves.t.forEach((t, idx) => {
      const existing = map.get(t) ?? { t };
      existing.weibull_h = fmdsData.weibull_curves.hazard_h_t[idx];
      map.set(t, existing);
    });

    return Array.from(map.values()).sort((a, b) => a.t - b.t);
  }, []);

  const simulatorData = useMemo(() => {
    const pts = [];
    for (let t = 5; t <= 400; t += 10) {
      pts.push({
        t,
        R_t: Number(weibullSurvival(t, beta, eta).toFixed(4)),
        h_t: Number(weibullHazard(t, beta, eta).toFixed(5)),
      });
    }
    return pts;
  }, [beta, eta]);

  const simMttf = weibullMttf(beta, eta);
  const phase = getBathtubPhase(beta);

  return (
    <div className="space-y-6">
      {/* Summary Header KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm">
          <div className="text-xs font-semibold text-slate-500 uppercase">Flotte Analysée</div>
          <div className="mt-1 text-xl font-extrabold text-slate-900">
            {fmdsData.n_failed_train + fmdsData.n_censored_test} moteurs
          </div>
          <div className="text-xs text-slate-600 mt-1">
            {fmdsData.n_failed_train} pannes (Train) + {fmdsData.n_censored_test} censurés à droite (Test)
          </div>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm">
          <div className="text-xs font-semibold text-slate-500 uppercase">MTTF Empirique (Train)</div>
          <div className="mt-1 text-xl font-extrabold text-slate-900">
            {fmdsData.empirical_mttf_cycles.toFixed(2)} cycles
          </div>
          <div className="text-xs text-slate-600 mt-1">
            Écart-type σ = {fmdsData.empirical_std_cycles.toFixed(2)} cycles
          </div>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm">
          <div className="text-xs font-semibold text-slate-500 uppercase">Weibull MV (MLE)</div>
          <div className="mt-1 text-xl font-extrabold text-cyan-700">
            β = {fmdsData.weibull_mle.beta_shape.toFixed(4)}
          </div>
          <div className="text-xs text-slate-600 mt-1">
            η = {fmdsData.weibull_mle.eta_scale.toFixed(2)} • MTTF ={' '}
            {fmdsData.weibull_mle.mttf_cycles.toFixed(2)}
          </div>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm">
          <div className="text-xs font-semibold text-slate-500 uppercase">Test Kolmogorov-Smirnov</div>
          <div className="mt-1 text-xl font-extrabold text-amber-700">
            D = {fmdsData.weibull_mle.ks_statistic.toFixed(4)}
          </div>
          <div className="text-xs text-slate-600 mt-1">
            p-value = {fmdsData.weibull_mle.ks_pvalue.toFixed(4)} (&lt; 0,05)
          </div>
        </div>
      </div>

      {/* Weibull MV vs MCO Comparison Table */}
      <div className="rounded-xl bg-white border border-slate-200 shadow-sm overflow-hidden print-break-avoid">
        <div className="px-5 py-3.5 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-bold text-sm sm:text-base">
            Comparaison Weibull Maximum de Vraisemblance (MV) vs. Moindres Carrés (MCO — Rangs médians de Bernard)
          </h4>
          <span className="text-xs text-cyan-300 font-medium">
            {fmdsData.weibull_mle.interpretation}
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="px-4 py-3 text-left font-semibold">Méthode d&apos;estimation</th>
                <th className="px-4 py-3 text-left font-semibold">Échantillon d&apos;ajustement</th>
                <th className="px-4 py-3 text-right font-semibold">Forme β</th>
                <th className="px-4 py-3 text-right font-semibold">Échelle η (cycles)</th>
                <th className="px-4 py-3 text-right font-semibold">MTTF (cycles)</th>
                <th className="px-4 py-3 text-left font-semibold">Test KS / Remarques</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-bold text-cyan-800">
                  Weibull Maximum de Vraisemblance (MV / MLE)
                </td>
                <td className="px-4 py-3 text-slate-700">
                  n = {fmdsData.n_failed_train} moteurs complets (Train)
                </td>
                <td className="px-4 py-3 text-right font-mono font-bold text-slate-900">
                  {fmdsData.weibull_mle.beta_shape.toFixed(4)}
                </td>
                <td className="px-4 py-3 text-right font-mono">
                  {fmdsData.weibull_mle.eta_scale.toFixed(2)}
                </td>
                <td className="px-4 py-3 text-right font-mono font-semibold text-emerald-700">
                  {fmdsData.weibull_mle.mttf_cycles.toFixed(2)}
                </td>
                <td className="px-4 py-3 text-xs text-slate-700">
                  D = {fmdsData.weibull_mle.ks_statistic.toFixed(4)}, p ={' '}
                  {fmdsData.weibull_mle.ks_pvalue.toFixed(4)} (MTTF empirique :{' '}
                  {fmdsData.empirical_mttf_cycles.toFixed(2)})
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-bold text-slate-900">
                  Weibull MCO (Rangs médians de Bernard)
                </td>
                <td className="px-4 py-3 text-slate-700">
                  n = {fmdsData.n_failed_train} moteurs complets (Train)
                </td>
                <td className="px-4 py-3 text-right font-mono font-bold text-slate-900">
                  {fmdsData.weibull_mco.beta_shape.toFixed(2)}
                </td>
                <td className="px-4 py-3 text-right font-mono">
                  {fmdsData.weibull_mco.eta_scale.toFixed(2)}
                </td>
                <td className="px-4 py-3 text-right font-mono text-slate-700">
                  {weibullMttf(
                    fmdsData.weibull_mco.beta_shape,
                    fmdsData.weibull_mco.eta_scale
                  ).toFixed(2)}
                </td>
                <td className="px-4 py-3 text-xs text-slate-600">
                  Régression log-log sur {fmdsData.weibull_mco.ln_t.length} points (F_i de Bernard)
                </td>
              </tr>
              <tr className="bg-slate-50">
                <td className="px-4 py-3 font-bold text-emerald-800">
                  Kaplan-Meier / Nelson-Aalen / Fleming-Harrington
                </td>
                <td className="px-4 py-3 text-slate-700">
                  N = {fmdsData.n_failed_train + fmdsData.n_censored_test} ({fmdsData.n_failed_train}{' '}
                  pannes + {fmdsData.n_censored_test} censures à droite)
                </td>
                <td className="px-4 py-3 text-right text-slate-400">Non-param.</td>
                <td className="px-4 py-3 text-right text-slate-400">Non-param.</td>
                <td className="px-4 py-3 text-right font-mono text-slate-700">
                  Médiane ≈ 202
                </td>
                <td className="px-4 py-3 text-xs text-slate-700">
                  Intègre directement les {fmdsData.n_censored_test} moteurs de test encore en vol
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="p-4 bg-amber-50/70 border-t border-amber-200 text-xs sm:text-sm text-slate-700 space-y-1.5">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong>Interprétation statistique rigoureuse :</strong> Les deux modèles Weibull (MV
              et MCO) ont été ajustés sur les{' '}
              <strong>{fmdsData.n_failed_train} moteurs d’entraînement défaillants</strong>. Tous
              deux confirment un fort régime d’usure (<strong>β &gt; 4</strong>). L’écart entre β ={' '}
              {fmdsData.weibull_mle.beta_shape.toFixed(2)} (MV) et β ={' '}
              {fmdsData.weibull_mco.beta_shape.toFixed(2)} (MCO) vient de la plus grande sensibilité
              de la régression log-log MCO aux points extrêmes dans les queues, alors que le
              Maximum de Vraisemblance optimise la vraisemblance complète (et supporte nativement la
              censure à droite en SdF industrielle, contrairement au MCO classique). Le test KS (p ={' '}
              {fmdsData.weibull_mle.ks_pvalue.toFixed(4)} &lt; 0,05) rejette formellement
              l’adéquation parfaite au seuil de 5 % en raison d’écarts aux queues, bien que la
              tendance centrale (MTTF Weibull {fmdsData.weibull_mle.mttf_cycles.toFixed(2)} vs
              empirique {fmdsData.empirical_mttf_cycles.toFixed(2)} cycles) reste très fidèle. Les
              estimateurs <strong>Kaplan-Meier</strong> et <strong>Nelson-Aalen</strong> exploitent
              quant à eux la flotte complète de <strong>200 moteurs</strong> (100 pannes + 100
              censurés à droite).
            </div>
          </div>
        </div>
      </div>

      {/* 2 Interactive Recharts Graphs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Survival Curves */}
        <div className="rounded-xl bg-white border border-slate-200 p-4 sm:p-5 shadow-sm print-break-avoid">
          <h4 className="font-bold text-slate-900 text-sm sm:text-base mb-1">
            1. Courbe de Survie R(t) : Kaplan-Meier vs. Fleming-Harrington vs. Weibull MV
          </h4>
          <p className="text-xs text-slate-500 mb-4">
            KM &amp; FH sur N = 200 moteurs (avec censure à droite) • Weibull MV sur n = 100 pannes
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={survivalData} margin={{ top: 10, right: 16, left: 0, bottom: 16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis
                  dataKey="t"
                  type="number"
                  domain={[0, 400]}
                  tick={{ fontSize: 11 }}
                  label={{ value: 'Cycles t', position: 'insideBottom', offset: -8, fontSize: 11 }}
                />
                <YAxis
                  domain={[0, 1]}
                  tick={{ fontSize: 11 }}
                  label={{ value: 'Survie R(t)', angle: -90, position: 'insideLeft', fontSize: 11 }}
                />
                <Tooltip
                  formatter={(value: number) => value.toFixed(4)}
                  labelFormatter={(label) => `Cycle t = ${label}`}
                />
                <Legend verticalAlign="top" height={32} wrapperStyle={{ fontSize: '12px' }} />
                <Line
                  type="stepAfter"
                  dataKey="km_R"
                  name="Kaplan-Meier (N=200)"
                  stroke="#0F172A"
                  strokeWidth={2.2}
                  dot={false}
                  connectNulls
                />
                <Line
                  type="monotone"
                  dataKey="fh_R"
                  name="Fleming-Harrington (N=200)"
                  stroke="#10B981"
                  strokeWidth={1.8}
                  strokeDasharray="4 4"
                  dot={false}
                  connectNulls
                />
                <Line
                  type="monotone"
                  dataKey="weibull_R"
                  name="Weibull MV (β=4.41, η=225)"
                  stroke="#06B6D4"
                  strokeWidth={2.5}
                  dot={false}
                  connectNulls
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Nelson-Aalen & Hazard */}
        <div className="rounded-xl bg-white border border-slate-200 p-4 sm:p-5 shadow-sm print-break-avoid">
          <h4 className="font-bold text-slate-900 text-sm sm:text-base mb-1">
            2. Hasard Cumulé Nelson-Aalen H(t) &amp; Taux Instantané Weibull h(t)
          </h4>
          <p className="text-xs text-slate-500 mb-4">
            Croissance monotone de h(t) confirmant l’usure accélérée après ~150 cycles
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={hazardData} margin={{ top: 10, right: 16, left: 0, bottom: 16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis
                  dataKey="t"
                  type="number"
                  domain={[0, 400]}
                  tick={{ fontSize: 11 }}
                  label={{ value: 'Cycles t', position: 'insideBottom', offset: -8, fontSize: 11 }}
                />
                <YAxis
                  yAxisId="left"
                  tick={{ fontSize: 11 }}
                  label={{
                    value: 'Hasard cumulé H(t)',
                    angle: -90,
                    position: 'insideLeft',
                    fontSize: 11,
                  }}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  tick={{ fontSize: 11 }}
                  label={{
                    value: 'Taux h(t)',
                    angle: 90,
                    position: 'insideRight',
                    fontSize: 11,
                  }}
                />
                <Tooltip labelFormatter={(label) => `Cycle t = ${label}`} />
                <Legend verticalAlign="top" height={32} wrapperStyle={{ fontSize: '12px' }} />
                <Line
                  yAxisId="left"
                  type="stepAfter"
                  dataKey="na_H"
                  name="Nelson-Aalen H(t)"
                  stroke="#F59E0B"
                  strokeWidth={2.2}
                  dot={false}
                  connectNulls
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="weibull_h"
                  name="Taux instantané Weibull h(t)"
                  stroke="#06B6D4"
                  strokeWidth={2.2}
                  dot={false}
                  connectNulls
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Interactive Weibull Simulator */}
      <div className="rounded-xl bg-white border border-cyan-200 p-5 shadow-sm print-break-avoid">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-cyan-700" />
            <h4 className="font-bold text-slate-900 text-base">
              Simulateur Interactif Weibull — Exploration de la Courbe en Baignoire
            </h4>
          </div>
          <button
            type="button"
            onClick={() => {
              setBeta(Number(fmdsData.weibull_mle.beta_shape.toFixed(2)));
              setEta(Math.round(fmdsData.weibull_mle.eta_scale));
            }}
            className="no-print print:hidden inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Réinitialiser sur Weibull MV (β={fmdsData.weibull_mle.beta_shape.toFixed(2)}, η=225)
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <div className="space-y-4">
            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
              <div className="flex justify-between text-sm font-semibold mb-1.5">
                <label htmlFor="beta-slider">Paramètre de forme β</label>
                <span className="font-mono text-cyan-700">{beta.toFixed(2)}</span>
              </div>
              <input
                id="beta-slider"
                type="range"
                min={0.5}
                max={5.0}
                step={0.05}
                value={beta}
                onChange={(e) => setBeta(parseFloat(e.target.value))}
                className="no-print print:hidden w-full accent-cyan-600 cursor-pointer"
              />
              <div className="no-print print:hidden flex justify-between text-[11px] text-slate-500 mt-1">
                <span>0.5 (Infantile)</span>
                <span>1.0 (Exponentielle)</span>
                <span>5.0 (Usure)</span>
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
              <div className="flex justify-between text-sm font-semibold mb-1.5">
                <label htmlFor="eta-slider">Vie caractéristique η (cycles)</label>
                <span className="font-mono text-emerald-700">{eta} cycles</span>
              </div>
              <input
                id="eta-slider"
                type="range"
                min={50}
                max={500}
                step={5}
                value={eta}
                onChange={(e) => setEta(parseInt(e.target.value, 10))}
                className="no-print print:hidden w-full accent-emerald-600 cursor-pointer"
              />
              <div className="no-print print:hidden flex justify-between text-[11px] text-slate-500 mt-1">
                <span>50</span>
                <span>225 (C-MAPSS)</span>
                <span>500</span>
              </div>
            </div>

            <div className={`p-4 rounded-xl border ${phase.colorClass}`}>
              <div className="flex items-center gap-1.5 font-bold text-sm">
                <Activity className="w-4 h-4" />
                <span>{phase.title}</span>
              </div>
              <p className="text-xs mt-1.5 leading-relaxed">{phase.description}</p>
              <div className="mt-2 pt-2 border-t border-current/20 text-xs">
                <strong>MTTF théorique :</strong> {simMttf.toFixed(1)} cycles
                <br />
                <strong>Stratégie :</strong> {phase.recommendedStrategy}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={simulatorData} margin={{ top: 10, right: 16, left: 0, bottom: 16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis
                  dataKey="t"
                  type="number"
                  domain={[0, 400]}
                  tick={{ fontSize: 11 }}
                  label={{ value: 'Cycles t', position: 'insideBottom', offset: -8, fontSize: 11 }}
                />
                <YAxis
                  yAxisId="left"
                  domain={[0, 1]}
                  tick={{ fontSize: 11 }}
                  label={{ value: 'Survie R(t)', angle: -90, position: 'insideLeft', fontSize: 11 }}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  tick={{ fontSize: 11 }}
                  label={{
                    value: 'Hasard h(t)',
                    angle: 90,
                    position: 'insideRight',
                    fontSize: 11,
                  }}
                />
                <Tooltip labelFormatter={(label) => `Cycle t = ${label}`} />
                <Legend verticalAlign="top" height={32} wrapperStyle={{ fontSize: '12px' }} />
                <ReferenceLine
                  yAxisId="left"
                  x={eta}
                  stroke="#94A3B8"
                  strokeDasharray="3 3"
                  label={{ value: `η=${eta} (R=36.8%)`, position: 'top', fontSize: 10 }}
                />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="R_t"
                  name="R(t) simulé"
                  stroke="#06B6D4"
                  strokeWidth={2.5}
                  dot={false}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="h_t"
                  name="h(t) simulé"
                  stroke="#F59E0B"
                  strokeWidth={2.2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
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
            ? 'Masquer la figure statique Kaggle (FMDS)'
            : 'Afficher la figure statique de référence Kaggle (fmds_survival_weibull_km.png)'}
        </button>
        {showStaticPlot && (
          <div className="mt-3 rounded-xl bg-white border border-slate-200 p-3 shadow-sm">
            <img
              src="./plots/fmds_survival_weibull_km.png"
              alt="Courbes FMDS Weibull, Kaplan-Meier et Nelson-Aalen"
              className="w-full max-w-4xl mx-auto rounded-lg"
            />
          </div>
        )}
      </div>
    </div>
  );
};
