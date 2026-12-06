/**
 * Approximation de Lanczos pour la fonction Gamma Eulerienne Gamma(z), z > 0.
 */
export function gammaFn(z: number): number {
  const g = 7;
  const p = [
    0.99999999999980993,
    676.5203681218851,
    -1259.1392167224028,
    771.32342877765313,
    -176.61502916214059,
    12.507343278686905,
    -0.13857109526572012,
    9.9843695780195716e-6,
    1.5056327351493116e-7,
  ];
  if (z < 0.5) {
    return Math.PI / (Math.sin(Math.PI * z) * gammaFn(1 - z));
  }
  const x = z - 1;
  let a = p[0];
  const t = x + g + 0.5;
  for (let i = 1; i < p.length; i++) {
    a += p[i] / (x + i);
  }
  return Math.sqrt(2 * Math.PI) * Math.pow(t, x + 0.5) * Math.exp(-t) * a;
}

export function weibullSurvival(t: number, beta: number, eta: number): number {
  if (t <= 0) return 1;
  return Math.exp(-Math.pow(t / eta, beta));
}

export function weibullHazard(t: number, beta: number, eta: number): number {
  const safeT = Math.max(t, 1);
  return (beta / eta) * Math.pow(safeT / eta, beta - 1);
}

export function weibullMttf(beta: number, eta: number): number {
  return eta * gammaFn(1 + 1 / beta);
}

export function getBathtubPhase(beta: number): {
  title: string;
  description: string;
  colorClass: string;
  recommendedStrategy: string;
} {
  if (beta < 0.95) {
    return {
      title: 'Mortalité infantile / Déverminage (β < 1)',
      description:
        'Le taux de défaillance instantané h(t) décroît avec le temps : défauts de fabrication, erreurs de montage ou rodage insuffisant.',
      colorClass: 'bg-amber-50 border-amber-300 text-amber-900',
      recommendedStrategy: 'Contrôle qualité renforcé, essais de déverminage (burn-in), maintenance corrective ciblée.',
    };
  }
  if (beta <= 1.05) {
    return {
      title: 'Vie utile / Hasard pur — Loi Exponentielle (β ≈ 1)',
      description:
        'Le taux de défaillance h(t) est quasi constant (sans mémoire). Les pannes résultent de chocs externes ou contraintes aléatoires.',
      colorClass: 'bg-cyan-50 border-cyan-300 text-cyan-900',
      recommendedStrategy: 'Surveillance conditionnelle temps réel (IIoT) : le remplacement systématique à âge fixe est inefficace.',
    };
  }
  return {
    title: 'Phase de vieillissement / Usure accélérée (β > 1)',
    description:
      'Le taux de défaillance h(t) croît fortement avec les cycles : fatigue mécanique, corrosion, dégradation thermique ou électrochimique.',
    colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900',
    recommendedStrategy: 'Maintenance Préventive optimisée ou Maintenance Prédictive (PHM / estimation RUL).',
  };
}
