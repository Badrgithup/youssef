import React, { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowUpDown, ChevronLeft, ChevronRight, Cpu, Image as ImageIcon, ShieldAlert } from 'lucide-react';
import { cmapssData, getMaintenanceStatus } from '../../lib/dataLoader';
import type { CmapssBenchmarkRow } from '../../lib/types';

type SortKey =
  | 'model'
  | 'val_rmse'
  | 'test_rmse_mean'
  | 'test_mae_mean'
  | 'nasa_score'
  | 'ensemble_rmse'
  | 'ensemble_mae'
  | 'ensemble_score';

export const CmapssTab: React.FC = () => {
  const [sortKey, setSortKey] = useState<SortKey>('ensemble_rmse');
  const [sortAsc, setSortAsc] = useState<boolean>(true);
  const [barMetric, setBarMetric] = useState<'rmse' | 'score'>('rmse');
  const [sortEnginesBy, setSortEnginesBy] = useState<'true_rul' | 'engine_id'>('true_rul');
  const [selectedEngineId, setSelectedEngineId] = useState<number>(1);
  const [showStaticPlot, setShowStaticPlot] = useState<boolean>(false);

  const sortedBenchmark = useMemo(() => {
    const copy = [...cmapssData.benchmark];
    copy.sort((a: CmapssBenchmarkRow, b: CmapssBenchmarkRow) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === 'string' && typeof bv === 'string') {
        return sortAsc ? av.localeCompare(bv) : bv.localeCompare(av);
      }
      return sortAsc ? (av as number) - (bv as number) : (bv as number) - (av as number);
    });
    return copy;
  }, [sortKey, sortAsc]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc((v) => !v);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const chartEngines = useMemo(() => {
    const copy = [...cmapssData.test_engines];
    if (sortEnginesBy === 'true_rul') {
      copy.sort((a, b) => a.true_rul_capped - b.true_rul_capped || a.engine_id - b.engine_id);
    } else {
      copy.sort((a, b) => a.engine_id - b.engine_id);
    }
    return copy.map((e, index) => ({
      ...e,
      orderIndex: index + 1,
      label: `#${e.engine_id}`,
    }));
  }, [sortEnginesBy]);

  const selectedEngine = useMemo(() => {
    return (
      cmapssData.test_engines.find((e) => e.engine_id === selectedEngineId) ??
      cmapssData.test_engines[0]
    );
  }, [selectedEngineId]);

  const absErrorBest = Math.abs(selectedEngine.pred_best - selectedEngine.true_rul_capped);
  const signedErrorBest = selectedEngine.pred_best - selectedEngine.true_rul_capped;
  const status = getMaintenanceStatus(selectedEngine.pred_best);

  const fleetCounts = useMemo(() => {
    let crit = 0;
    let surv = 0;
    let sain = 0;
    cmapssData.test_engines.forEach((e) => {
      const st = getMaintenanceStatus(e.pred_best).label;
      if (st === 'Critique') crit += 1;
      else if (st === 'Surveillance') surv += 1;
      else sain += 1;
    });
    return { crit, surv, sain };
  }, []);

  return (
    <div className="space-y-6">
      {/* Dataset & Architecture Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-xl bg-white border border-slate-200 p-5 shadow-sm print-break-avoid">
          <div className="flex items-center gap-2 text-cyan-800 font-bold text-base mb-2">
            <Cpu className="w-5 h-5" />
            <h4>Architecture Gagnante : {cmapssData.best_model} (5 graines aléatoires)</h4>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            Fenêtre glissante de <strong>W = {cmapssData.window_size} cycles</strong> sur{' '}
            <strong>{cmapssData.n_features} capteurs informatifs</strong> (
            <span className="font-mono text-xs text-slate-600">
              {cmapssData.features.join(', ')}
            </span>
            ), avec plafond RUL à <strong>{cmapssData.rul_cap} cycles</strong>. Une couche de{' '}
            <strong>Feature Attention</strong> pondère dynamiquement chaque capteur par pas de
            temps avant l’encodeur <strong>LSTM 2 couches</strong> produisant un goulot
            d’étranglement (bottleneck) de dimension 32. Cet embedding est fusionné avec les
            statistiques de fenêtre (<em>last, mean, std, trend</em>) puis injecté dans{' '}
            <strong>XGBoost</strong>.
          </p>
        </div>

        <div className="rounded-xl bg-slate-900 text-white p-5 shadow-sm print-break-avoid">
          <div className="flex items-center gap-2 text-amber-300 font-bold text-sm mb-2">
            <ShieldAlert className="w-4 h-4" />
            <span>Score Asymétrique NASA</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            En sécurité aéronautique, une prédiction tardive/optimiste (
            <span className="font-mono text-amber-200">d = RUL_pred − RUL_vrai ≥ 0</span>) expose à
            une panne en vol et est pénalisée par <span className="font-mono">exp(d/10) − 1</span>,
            plus sévère que l’alerte précoce <span className="font-mono">exp(−d/13) − 1</span>.
          </p>
          <div className="mt-3 pt-2 border-t border-slate-700 text-xs flex justify-between text-cyan-300 font-semibold">
            <span>Critique (&lt;25): {fleetCounts.crit}</span>
            <span>Surv. (25–60): {fleetCounts.surv}</span>
            <span>Sain (&gt;60): {fleetCounts.sain}</span>
          </div>
        </div>
      </div>

      {/* Sortable Benchmark Table */}
      <div className="rounded-xl bg-white border border-slate-200 shadow-sm overflow-hidden print-break-avoid">
        <div className="px-5 py-3.5 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-bold text-sm sm:text-base">
            Benchmark des 7 modèles ML/DL sur {cmapssData.dataset} ({cmapssData.n_train_engines}{' '}
            Train / {cmapssData.n_test_engines} Test)
          </h4>
          <span className="text-xs text-slate-300">Cliquez sur un en-tête pour trier</span>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                {(
                  [
                    ['model', 'Modèle', 'left'],
                    ['val_rmse', 'Val RMSE', 'right'],
                    ['test_rmse_mean', 'Test RMSE (± std)', 'right'],
                    ['test_mae_mean', 'Test MAE (± std)', 'right'],
                    ['nasa_score', 'Score NASA (Moy.)', 'right'],
                    ['ensemble_rmse', 'Ensemble RMSE', 'right'],
                    ['ensemble_mae', 'Ensemble MAE', 'right'],
                    ['ensemble_score', 'Ensemble Score', 'right'],
                  ] as const
                ).map(([key, label, align]) => (
                  <th
                    key={key}
                    onClick={() => handleSort(key)}
                    className={`px-3.5 py-3 font-semibold cursor-pointer select-none hover:bg-slate-200/70 transition ${
                      align === 'right' ? 'text-right' : 'text-left'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1">
                      {label}
                      <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {sortedBenchmark.map((row) => {
                const isBest = row.model === cmapssData.best_model;
                return (
                  <tr
                    key={row.model}
                    className={isBest ? 'bg-cyan-50/70 font-medium' : 'hover:bg-slate-50/80'}
                  >
                    <td className="px-3.5 py-2.5 font-mono text-xs sm:text-sm font-bold text-slate-900">
                      {row.model}
                      {isBest && (
                        <span className="ml-2 px-2 py-0.5 rounded-full text-[10px] font-sans font-bold bg-emerald-600 text-white">
                          MEILLEUR
                        </span>
                      )}
                    </td>
                    <td className="px-3.5 py-2.5 text-right font-mono">{row.val_rmse.toFixed(2)}</td>
                    <td className="px-3.5 py-2.5 text-right font-mono">
                      {row.test_rmse_mean.toFixed(2)} ± {row.test_rmse_std.toFixed(2)}
                    </td>
                    <td className="px-3.5 py-2.5 text-right font-mono">
                      {row.test_mae_mean.toFixed(2)} ± {row.test_mae_std.toFixed(2)}
                    </td>
                    <td className="px-3.5 py-2.5 text-right font-mono">{row.nasa_score.toFixed(1)}</td>
                    <td className="px-3.5 py-2.5 text-right font-mono font-bold text-cyan-800">
                      {row.ensemble_rmse.toFixed(2)}
                    </td>
                    <td className="px-3.5 py-2.5 text-right font-mono">{row.ensemble_mae.toFixed(2)}</td>
                    <td className="px-3.5 py-2.5 text-right font-mono font-semibold text-emerald-700">
                      {row.ensemble_score.toFixed(1)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Benchmark Bar Chart + 100 Engines Scatter/Line */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl bg-white border border-slate-200 p-4 sm:p-5 shadow-sm print-break-avoid">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h4 className="font-bold text-slate-900 text-sm sm:text-base">
              Comparaison graphique des 7 modèles
            </h4>
            <div className="no-print inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-100 text-xs">
              <button
                type="button"
                onClick={() => setBarMetric('rmse')}
                className={`px-2.5 py-1 rounded-md font-semibold transition ${
                  barMetric === 'rmse' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                RMSE &amp; MAE
              </button>
              <button
                type="button"
                onClick={() => setBarMetric('score')}
                className={`px-2.5 py-1 rounded-md font-semibold transition ${
                  barMetric === 'score' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Score NASA
              </button>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={cmapssData.benchmark}
                margin={{ top: 10, right: 10, left: 0, bottom: 36 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis
                  dataKey="model"
                  angle={-22}
                  textAnchor="end"
                  interval={0}
                  height={56}
                  tick={{ fontSize: 10 }}
                />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend verticalAlign="top" height={30} wrapperStyle={{ fontSize: '12px' }} />
                {barMetric === 'rmse' ? (
                  <>
                    <Bar dataKey="test_rmse_mean" name="Test RMSE (Moy.)" fill="#94A3B8" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="ensemble_rmse" name="Ensemble RMSE" fill="#06B6D4" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="ensemble_mae" name="Ensemble MAE" fill="#10B981" radius={[4, 4, 0, 0]} />
                  </>
                ) : (
                  <>
                    <Bar dataKey="nasa_score" name="Score NASA (Moy.)" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="ensemble_score" name="Score NASA Ensemble" fill="#0F172A" radius={[4, 4, 0, 0]} />
                  </>
                )}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 100 Test Engines Sorted by True RUL */}
        <div className="rounded-xl bg-white border border-slate-200 p-4 sm:p-5 shadow-sm print-break-avoid">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h4 className="font-bold text-slate-900 text-sm sm:text-base">
              RUL Réel (plafonné 125) vs. Prédictions sur les 100 moteurs Test
            </h4>
            <div className="no-print inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-100 text-xs">
              <button
                type="button"
                onClick={() => setSortEnginesBy('true_rul')}
                className={`px-2.5 py-1 rounded-md font-semibold transition ${
                  sortEnginesBy === 'true_rul' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Tri par RUL réel
              </button>
              <button
                type="button"
                onClick={() => setSortEnginesBy('engine_id')}
                className={`px-2.5 py-1 rounded-md font-semibold transition ${
                  sortEnginesBy === 'engine_id' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Par Engine ID
              </button>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartEngines} margin={{ top: 10, right: 12, left: 0, bottom: 16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis
                  dataKey={sortEnginesBy === 'true_rul' ? 'orderIndex' : 'engine_id'}
                  tick={{ fontSize: 11 }}
                  label={{
                    value:
                      sortEnginesBy === 'true_rul'
                        ? 'Rang moteur (trié par RUL réel croissant)'
                        : 'Identifiant Moteur (#1–#100)',
                    position: 'insideBottom',
                    offset: -8,
                    fontSize: 11,
                  }}
                />
                <YAxis
                  domain={[0, 140]}
                  tick={{ fontSize: 11 }}
                  label={{ value: 'RUL (cycles)', angle: -90, position: 'insideLeft', fontSize: 11 }}
                />
                <Tooltip
                  labelFormatter={(_, payload) => {
                    const p = payload?.[0]?.payload;
                    return p ? `Moteur #${p.engine_id}` : '';
                  }}
                />
                <Legend verticalAlign="top" height={30} wrapperStyle={{ fontSize: '12px' }} />
                <Line
                  type="monotone"
                  dataKey="true_rul_capped"
                  name="RUL Réel (cap 125)"
                  stroke="#0F172A"
                  strokeWidth={2.4}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="pred_best"
                  name="Hybrid_LSTM_Attention"
                  stroke="#06B6D4"
                  strokeWidth={1.8}
                  dot={{ r: 1.5 }}
                />
                <Line
                  type="monotone"
                  dataKey="pred_xgb"
                  name="XGBoost seul"
                  stroke="#F59E0B"
                  strokeWidth={1.2}
                  strokeDasharray="3 3"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Interactive Engine Selector */}
      <div className="rounded-xl bg-white border border-cyan-200 p-5 shadow-sm print-break-avoid">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h4 className="font-bold text-slate-900 text-base">
              Inspecteur Interactif par Moteur (Flotte Test FD001 : #1 à #100)
            </h4>
            <p className="text-xs text-slate-500">
              Sélectionnez un turboréacteur pour afficher son diagnostic RUL et sa décision GMAO
            </p>
          </div>

          <div className="no-print flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedEngineId((id) => Math.max(1, id - 1))}
              className="p-2 rounded-lg border border-slate-300 hover:bg-slate-100 text-slate-700"
              aria-label="Moteur précédent"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <select
              value={selectedEngineId}
              onChange={(e) => setSelectedEngineId(Number(e.target.value))}
              className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:border-cyan-500"
              aria-label="Sélectionner un moteur"
            >
              {cmapssData.test_engines.map((eng) => (
                <option key={eng.engine_id} value={eng.engine_id}>
                  Engine #{eng.engine_id} (Réel: {eng.true_rul_capped} | Prédit: {eng.pred_best.toFixed(1)})
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setSelectedEngineId((id) => Math.min(100, id + 1))}
              className="p-2 rounded-lg border border-slate-300 hover:bg-slate-100 text-slate-700"
              aria-label="Moteur suivant"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
            <div className="text-xs text-slate-500 font-semibold uppercase">Moteur sélectionné</div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">
              Engine #{selectedEngine.engine_id}
            </div>
            <div className="mt-1.5">
              <span
                className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold border ${status.badgeClass}`}
              >
                Statut : {status.label}
              </span>
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
            <div className="text-xs text-slate-500 font-semibold uppercase">RUL Réel (Cap 125)</div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1 font-mono">
              {selectedEngine.true_rul_capped.toFixed(1)} <span className="text-xs font-sans">cycles</span>
            </div>
            <div className="text-xs text-slate-500 mt-1">
              Brut sans plafond : {selectedEngine.true_rul_raw.toFixed(0)} cycles
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-cyan-50/70 border border-cyan-200">
            <div className="text-xs text-cyan-800 font-semibold uppercase">
              Prédit (Hybrid_LSTM_Attn)
            </div>
            <div className="text-2xl font-extrabold text-cyan-900 mt-1 font-mono">
              {selectedEngine.pred_best.toFixed(2)} <span className="text-xs font-sans">cycles</span>
            </div>
            <div className="text-xs text-cyan-700 mt-1">
              LSTM : {selectedEngine.pred_lstm.toFixed(2)} | XGB : {selectedEngine.pred_xgb.toFixed(2)}
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
            <div className="text-xs text-slate-500 font-semibold uppercase">Erreur Absolue</div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1 font-mono">
              {absErrorBest.toFixed(2)} <span className="text-xs font-sans">cycles</span>
            </div>
            <div className="text-xs text-slate-600 mt-1">
              Écart signé : {signedErrorBest >= 0 ? '+' : ''}
              {signedErrorBest.toFixed(2)} ({signedErrorBest >= 0 ? 'optimiste' : 'conservateur'})
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-900 text-white border border-slate-700">
            <div className="text-xs text-cyan-300 font-semibold uppercase">Décision GMAO 4.0</div>
            <div className="text-xs sm:text-sm font-medium mt-1.5 leading-snug text-slate-100">
              {status.action}
            </div>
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
            ? 'Masquer la figure statique Kaggle (C-MAPSS)'
            : 'Afficher la figure statique de référence Kaggle (cmapss_rul_prediction.png)'}
        </button>
        {showStaticPlot && (
          <div className="mt-3 rounded-xl bg-white border border-slate-200 p-3 shadow-sm">
            <img
              src="./plots/cmapss_rul_prediction.png"
              alt="Prédictions RUL NASA C-MAPSS FD001"
              className="w-full max-w-4xl mx-auto rounded-lg"
            />
          </div>
        )}
      </div>
    </div>
  );
};
