import cmapssRaw from '../data/cmapss_fd001_results.json';
import fmdsRaw from '../data/fmds_reliability_results.json';
import batteryRaw from '../data/battery_rul_results.json';
import type { BatteryResults, CmapssBenchmarkRow, CmapssResults, FmdsReliabilityResults } from './types';

export const cmapssData = cmapssRaw as CmapssResults;
export const fmdsData = fmdsRaw as FmdsReliabilityResults;
export const batteryData = batteryRaw as BatteryResults;

export function getBestEnsembleRow(data: CmapssResults): CmapssBenchmarkRow {
  return data.benchmark.reduce((best, curr) =>
    curr.ensemble_rmse < best.ensemble_rmse ? curr : best
  );
}

export function getMaintenanceStatus(rul: number): {
  label: 'Critique' | 'Surveillance' | 'Sain';
  badgeClass: string;
  action: string;
} {
  if (rul < 25) {
    return {
      label: 'Critique',
      badgeClass: 'bg-rose-100 text-rose-800 border-rose-300',
      action: 'Dépose moteur / arrêt prioritaire & OT immédiat GMAO',
    };
  }
  if (rul <= 60) {
    return {
      label: 'Surveillance',
      badgeClass: 'bg-amber-100 text-amber-800 border-amber-300',
      action: 'Inspection endoscopique et planification intervention',
    };
  }
  return {
    label: 'Sain',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    action: 'Exploitation nominale sous monitoring continu',
  };
}
