export interface GlossaryEntry {
  term: string;
  category: 'FMDS & Survie' | 'PHM & IA' | 'Stratégie & Normes' | 'Lean & GMAO';
  definition: string;
}

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    term: 'FMDS',
    category: 'FMDS & Survie',
    definition:
      'Fiabilité, Maintenabilité, Disponibilité et Sécurité (RAMS en anglais). Ensemble des propriétés caractérisant l’aptitude d’un système à accomplir ses fonctions requises sans défaillance critique.',
  },
  {
    term: 'RUL',
    category: 'PHM & IA',
    definition:
      'Remaining Useful Life (Durée de vie utile résiduelle). Nombre de cycles ou d’heures restant avant qu’un équipement n’atteigne son seuil critique de défaillance ou de fin de vie (EOL).',
  },
  {
    term: 'SOH',
    category: 'PHM & IA',
    definition:
      'State of Health (État de santé d’une batterie). Ratio exprimé en pourcentage entre la capacité actuelle mesurée Q(k) et la capacité nominale initiale Q0 (ex. Q0 = 2,0 Ah).',
  },
  {
    term: 'EOL',
    category: 'PHM & IA',
    definition:
      'End of Life (Fin de vie). Seuil prédéfini de performance en deçà duquel l’actif doit être remplacé ou reclassé (ex. 1,4 Ah soit 70 % de SOH pour nos batteries Li-Ion).',
  },
  {
    term: 'MTBF',
    category: 'FMDS & Survie',
    definition:
      'Mean Time Between Failures (Temps moyen de bon fonctionnement entre pannes). Indicateur de fiabilité des systèmes réparables (pour un système non réparable, on parle de MTTF).',
  },
  {
    term: 'MTTR',
    category: 'FMDS & Survie',
    definition:
      'Mean Time To Repair (Temps moyen de réparation / rétablissement). Mesure directe de la maintenabilité incluant diagnostic, intervention et remise en service.',
  },
  {
    term: 'TRS / OEE',
    category: 'Lean & GMAO',
    definition:
      'Taux de Rendement Synthétique (Overall Equipment Effectiveness). Produit Disponibilité × Performance × Qualité mesurant l’efficacité globale d’un moyen de production en TPM.',
  },
  {
    term: 'GMAO 4.0',
    category: 'Lean & GMAO',
    definition:
      'Gestion de Maintenance Assistée par Ordinateur de nouvelle génération interconnectée aux flux IIoT, aux modèles IA de pronostic et aux mobiles des techniciens pour déclencher automatiquement les ordres de travail.',
  },
  {
    term: 'Censure à droite',
    category: 'FMDS & Survie',
    definition:
      'Situation statistique où l’observation d’un équipement s’arrête avant sa panne (ex. les 100 moteurs de test C-MAPSS encore fonctionnels au dernier cycle enregistré). On sait seulement que T > t_observé.',
  },
  {
    term: 'MCO (Rangs médians de Bernard)',
    category: 'FMDS & Survie',
    definition:
      'Moindres Carrés Ordinaires appliqués sur le papier de Weibull linéarisé ln(-ln(1 - F_i)) en fonction de ln(t_i), avec estimation de la probabilité cumulée par la formule de Bernard F_i = (i - 0,3)/(N + 0,4).',
  },
  {
    term: 'MV (Maximum de Vraisemblance)',
    category: 'FMDS & Survie',
    definition:
      'Maximum Likelihood Estimation (MLE). Méthode paramétrique estimant β et η en maximisant la vraisemblance de l’échantillon ; robuste aux queues de distribution et compatible théoriquement avec la censure.',
  },
  {
    term: 'Kaplan-Meier',
    category: 'FMDS & Survie',
    definition:
      'Estimateur non-paramétrique en escalier de la fonction de survie R(t), prenant en compte exactement l’instant des pannes et des censures à droite via le produit limite des probabilités conditionnelles de survie.',
  },
  {
    term: 'Nelson-Aalen',
    category: 'FMDS & Survie',
    definition:
      'Estimateur non-paramétrique de la fonction de hasard cumulé H(t) = Σ d_j / n_j, où d_j est le nombre de pannes à l’instant t_j et n_j l’effectif encore à risque.',
  },
  {
    term: 'Fleming-Harrington',
    category: 'FMDS & Survie',
    definition:
      'Estimateur non-paramétrique lissé de la fonction de survie directement déduit de Nelson-Aalen par la relation S_FH(t) = exp(-H_NA(t)), offrant une meilleure régularité sur petits effectifs à risque.',
  },
  {
    term: 'ISO 55000',
    category: 'Stratégie & Normes',
    definition:
      'Famille de normes internationales dédiée au management des actifs (Asset Management), alignant les décisions de maintenance, risques et coûts sur le cycle de vie complet.',
  },
  {
    term: 'ISO 50001',
    category: 'Stratégie & Normes',
    definition:
      'Norme internationale pour les Systèmes de Management de l’Énergie (SMÉ) basée sur l’amélioration continue PDCA, la Situation Énergétique de Référence (SER) et les Indicateurs de Performance Énergétique (IPE).',
  },
  {
    term: 'Digital Twin (Jumeau Numérique)',
    category: 'PHM & IA',
    definition:
      'Réplique virtuelle dynamique d’un actif physique alimentée en temps réel par les capteurs IIoT et couplant modèles physiques (Simulink/Simscape) et IA prédictive pour simuler des scénarios prescriptifs.',
  },
];
