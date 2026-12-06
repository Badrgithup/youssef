import React, { useEffect, useState } from 'react';
import {
  Activity,
  Award,
  BatteryCharging,
  Cpu,
  Edit3,
  GraduationCap,
  Layers,
  RotateCcw,
  Users,
  Check,
} from 'lucide-react';
import { batteryData, cmapssData, fmdsData, getBestEnsembleRow } from '../lib/dataLoader';

const DEFAULT_TEAM = [
  'Membre 1 - Coordinateur',
  'Membre 2',
  'Membre 3',
  'Membre 4',
  'Membre 5',
  'Membre 6',
];

const STORAGE_KEY = 'ensit_sdf_portfolio_team_v1';

export const Hero: React.FC = () => {
  const bestRow = getBestEnsembleRow(cmapssData);
  const totalModels = cmapssData.benchmark.length + 2; // 7 ML/DL + Weibull + Dégradation Mathématique
  const ratioMae = (
    batteryData.metrics.mathematical_model.mae / batteryData.metrics.hybrid_ai_model.mae
  ).toFixed(1);

  const [team, setTeam] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === 6) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_TEAM;
  });
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(team));
    } catch {
      // ignore storage errors
    }
  }, [team]);

  const updateMember = (idx: number, val: string) => {
    setTeam((prev) => prev.map((m, i) => (i === idx ? val : m)));
  };

  return (
    <section id="top" className="bg-navy text-white relative overflow-hidden border-b border-slate-800">
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 25%, #06B6D4 0%, transparent 45%), radial-gradient(circle at 85% 75%, #10B981 0%, transparent 40%)',
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-wrap items-center gap-2.5 mb-5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/35 text-cyan-300 text-xs font-semibold">
            <GraduationCap className="w-3.5 h-3.5" />
            Module SdF &amp; Maintenance • ENSIT • Encadrant : Prof. Fayçal Ben Hmida
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs font-semibold">
            <Award className="w-3.5 h-3.5" />
            Données Expérimentales Réelles Kaggle
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white max-w-4xl leading-tight">
          Portfolio Numérique — Maintenance Intelligente et Stratégies 4.0
        </h1>
        <p className="mt-3 text-base sm:text-xl text-slate-300 max-w-3xl font-normal">
          De l&apos;Analyse Statistique FMDS au Pronostic RUL par IA Hybride (Aéronautique &amp; Énergie)
        </p>

        {/* 4 Dynamic KPI Cards from JSON */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl bg-slate-800/80 border border-slate-700/80 p-4 shadow-sm backdrop-blur-sm">
            <div className="flex items-center justify-between text-cyan-300 text-xs font-semibold uppercase tracking-wider">
              <span>Meilleur RMSE Ensemble</span>
              <Cpu className="w-4 h-4" />
            </div>
            <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-white">
              {bestRow.ensemble_rmse.toFixed(2)}{' '}
              <span className="text-sm font-medium text-slate-400">cycles</span>
            </div>
            <div className="mt-1.5 text-xs text-slate-300">
              <span className="font-mono text-cyan-300">{bestRow.model}</span> • MAE{' '}
              {bestRow.ensemble_mae.toFixed(2)} • Score {bestRow.ensemble_score.toFixed(1)}
            </div>
          </div>

          <div className="rounded-xl bg-slate-800/80 border border-slate-700/80 p-4 shadow-sm backdrop-blur-sm">
            <div className="flex items-center justify-between text-emerald-300 text-xs font-semibold uppercase tracking-wider">
              <span>Loi de Weibull (MV / MCO)</span>
              <Activity className="w-4 h-4" />
            </div>
            <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-white">
              β = {fmdsData.weibull_mle.beta_shape.toFixed(2)}{' '}
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                β &gt; 1 Usure
              </span>
            </div>
            <div className="mt-1.5 text-xs text-slate-300">
              η = {fmdsData.weibull_mle.eta_scale.toFixed(2)} cycles • MTTF ={' '}
              {fmdsData.weibull_mle.mttf_cycles.toFixed(2)} (MCO β={fmdsData.weibull_mco.beta_shape.toFixed(2)})
            </div>
          </div>

          <div className="rounded-xl bg-slate-800/80 border border-slate-700/80 p-4 shadow-sm backdrop-blur-sm">
            <div className="flex items-center justify-between text-amber-300 text-xs font-semibold uppercase tracking-wider">
              <span>Batteries Li-Ion (MAE)</span>
              <BatteryCharging className="w-4 h-4" />
            </div>
            <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-white">
              {batteryData.metrics.hybrid_ai_model.mae.toFixed(2)}{' '}
              <span className="text-sm font-medium text-slate-400">
                vs {batteryData.metrics.mathematical_model.mae.toFixed(2)}
              </span>
            </div>
            <div className="mt-1.5 text-xs text-slate-300">
              IA Hybride vs Modèle Mathématique (~{ratioMae}× moins d&apos;erreur)
            </div>
          </div>

          <div className="rounded-xl bg-slate-800/80 border border-slate-700/80 p-4 shadow-sm backdrop-blur-sm">
            <div className="flex items-center justify-between text-cyan-300 text-xs font-semibold uppercase tracking-wider">
              <span>Modèles Benchmarkés</span>
              <Layers className="w-4 h-4" />
            </div>
            <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-white">
              {totalModels} <span className="text-sm font-medium text-slate-400">modèles</span>
            </div>
            <div className="mt-1.5 text-xs text-slate-300">
              {cmapssData.benchmark.length} architectures ML/DL + 2 références stat./physique
            </div>
          </div>
        </div>

        {/* Editable Team Card */}
        <div className="mt-6 rounded-xl bg-slate-800/60 border border-slate-700/90 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-cyan-300">
              <Users className="w-4 h-4" />
              <span>Équipe de 6 Étudiants — Projet ENSIT</span>
            </div>
            <div className="no-print flex items-center gap-2">
              {editing && (
                <button
                  type="button"
                  onClick={() => setTeam(DEFAULT_TEAM)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs bg-slate-700 hover:bg-slate-600 text-slate-200 transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Réinitialiser
                </button>
              )}
              <button
                type="button"
                onClick={() => setEditing((v) => !v)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-200 border border-cyan-400/40 transition"
              >
                {editing ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> Valider les noms
                  </>
                ) : (
                  <>
                    <Edit3 className="w-3.5 h-3.5" /> Éditer l&apos;équipe
                  </>
                )}
              </button>
            </div>
          </div>

          {editing ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {team.map((member, idx) => (
                <input
                  key={idx}
                  type="text"
                  value={member}
                  onChange={(e) => updateMember(idx, e.target.value)}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-600 text-sm text-white focus:outline-none focus:border-cyan-400"
                  aria-label={`Nom du membre ${idx + 1}`}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {team.map((member, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center px-3 py-1 rounded-lg bg-slate-900/70 border border-slate-700 text-xs sm:text-sm text-slate-200"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mr-2" />
                  {member}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
