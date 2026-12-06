import React, { useState } from 'react';
import { Activity, BatteryCharging, LineChart as LineChartIcon, Plane } from 'lucide-react';
import { SectionShell } from './SectionShell';
import { FmdsTab } from './s5/FmdsTab';
import { CmapssTab } from './s5/CmapssTab';
import { BatteryTab } from './s5/BatteryTab';

type TabId = 'fmds' | 'cmapss' | 'battery';

const TABS: { id: TabId; label: string; sub: string; icon: React.ReactNode }[] = [
  {
    id: 'fmds',
    label: '5.1 — Analyse FMDS & Fiabilité Statistique',
    sub: 'Weibull MV vs MCO • Kaplan-Meier • Nelson-Aalen • Simulateur',
    icon: <Activity className="w-4 h-4" />,
  },
  {
    id: 'cmapss',
    label: '5.2 — PHM Aéronautique (NASA C-MAPSS)',
    sub: 'Benchmark 7 modèles • 100 moteurs Test • Sélecteur interactif',
    icon: <Plane className="w-4 h-4" />,
  },
  {
    id: 'battery',
    label: '5.3 — PHM Énergie (Batteries Li-Ion)',
    sub: 'Modèle Mathématique vs IA Hybride LSTM-Attention + XGBoost',
    icon: <BatteryCharging className="w-4 h-4" />,
  },
];

interface Section5DashboardProps {
  isPrintMode: boolean;
}

export const Section5Dashboard: React.FC<Section5DashboardProps> = ({ isPrintMode }) => {
  const [activeTab, setActiveTab] = useState<TabId>('fmds');

  const showFmds = isPrintMode || activeTab === 'fmds';
  const showCmapss = isPrintMode || activeTab === 'cmapss';
  const showBattery = isPrintMode || activeTab === 'battery';

  return (
    <SectionShell
      id="sec-5"
      number="05"
      title="Pronostic, PHM & Résultats Expérimentaux"
      subtitle="Tableau de bord interactif 100 % connecté aux fichiers JSON Kaggle (FMDS, C-MAPSS FD001, Batteries Li-Ion)"
      icon={<LineChartIcon className="w-5 h-5" />}
    >
      {/* Tab Navigation Bar (hidden on print because all 3 panels expand) */}
      <div className="no-print print:hidden grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
        {TABS.map((t) => {
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`text-left rounded-xl p-4 border transition shadow-sm flex items-start gap-3 ${
                isActive
                  ? 'bg-navy text-white border-navy ring-2 ring-cyan-400/50'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-cyan-300 hover:bg-cyan-50/30'
              }`}
            >
              <span
                className={`mt-0.5 p-2 rounded-lg shrink-0 ${
                  isActive ? 'bg-cyan-500 text-slate-950' : 'bg-slate-100 text-cyan-700'
                }`}
              >
                {t.icon}
              </span>
              <div>
                <div className="font-bold text-sm leading-snug">{t.label}</div>
                <div
                  className={`text-xs mt-1 ${
                    isActive ? 'text-cyan-200' : 'text-slate-500'
                  }`}
                >
                  {t.sub}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Tab Panels — isPrintMode mounts & reveals all 3 panels before window.print() so Recharts draws SVGs */}
      <div className={showFmds ? 'block mb-6 print:mb-8' : 'hidden print:block print-expand'}>
        <h3
          className={
            isPrintMode
              ? 'text-lg font-bold text-navy mb-3 border-b border-slate-300 pb-1'
              : 'print-only text-lg font-bold text-navy mb-3 border-b border-slate-300 pb-1'
          }
        >
          5.1 — Analyse FMDS &amp; Fiabilité Statistique
        </h3>
        <FmdsTab />
      </div>

      <div className={showCmapss ? 'block mb-6 print:mb-8' : 'hidden print:block print-expand'}>
        <h3
          className={
            isPrintMode
              ? 'text-lg font-bold text-navy mb-3 mt-6 border-b border-slate-300 pb-1'
              : 'print-only text-lg font-bold text-navy mb-3 border-b border-slate-300 pb-1'
          }
        >
          5.2 — PHM Aéronautique : Turboréacteurs NASA C-MAPSS FD001
        </h3>
        <CmapssTab />
      </div>

      <div className={showBattery ? 'block' : 'hidden print:block print-expand'}>
        <h3
          className={
            isPrintMode
              ? 'text-lg font-bold text-navy mb-3 mt-6 border-b border-slate-300 pb-1'
              : 'print-only text-lg font-bold text-navy mb-3 border-b border-slate-300 pb-1'
          }
        >
          5.3 — PHM Énergie : Batteries Li-Ion (Modèle Mathématique vs IA Hybride)
        </h3>
        <BatteryTab />
      </div>
    </SectionShell>
  );
};
