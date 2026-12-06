export interface QuizQuestion {
  id: number;
  category: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    category: 'FMDS & Weibull',
    question:
      'Dans une loi de Weibull à 2 paramètres, qu’indique un paramètre de forme β > 1 (ex. β = 4,41 sur C-MAPSS FD001) ?',
    options: [
      'Une mortalité infantile due à des défauts de mise en service',
      'Un taux de défaillance constant (hasard pur, loi exponentielle)',
      'Une phase de vieillissement et d’usure avec taux de défaillance croissant',
      'Une erreur de convergence numérique de l’estimateur',
    ],
    correctIndex: 2,
    explanation:
      'Lorsque β > 1, le taux de défaillance instantané h(t) = (β/η)(t/η)^(β-1) augmente avec le temps. Cela caractérise la zone d’usure de la courbe en baignoire et justifie une maintenance préventive ou prédictive.',
  },
  {
    id: 2,
    category: 'Survie & Censure',
    question:
      'Dans notre étude FMDS, pourquoi l’estimateur de Kaplan-Meier et l’estimateur du Maximum de Vraisemblance (MV) sont-ils privilégiés face aux Moindres Carrés (MCO) sur flottes industrielles ?',
    options: [
      'Ils ne nécessitent aucune donnée de durée de vie',
      'Ils permettent de prendre en compte rigoureusement les équipements censurés à droite (encore en service)',
      'Ils supposent toujours une distribution gaussienne des pannes',
      'Ils réduisent artificiellement le MTTF de 50 %',
    ],
    correctIndex: 1,
    explanation:
      'En exploitation réelle, de nombreux équipements n’ont pas encore connu de défaillance à la date d’audit (censure à droite, ex. les 100 moteurs de test C-MAPSS). Kaplan-Meier, Nelson-Aalen et la vraisemblance Weibull MV intègrent cette information sans biais.',
  },
  {
    id: 3,
    category: 'Indicateurs FMDS',
    question:
      'Comment calcule-t-on la disponibilité intrinsèque A d’un système réparable à partir de son MTBF et de son MTTR ?',
    options: [
      'A = MTTR / (MTBF + MTTR)',
      'A = MTBF / (MTBF + MTTR)',
      'A = MTBF × MTTR',
      'A = (MTBF - MTTR) / MTBF',
    ],
    correctIndex: 1,
    explanation:
      'La disponibilité asymptotique intrinsèque mesure la proportion du temps durant laquelle le système est apte à assurer sa fonction : A = MTBF / (MTBF + MTTR).',
  },
  {
    id: 4,
    category: 'PHM Aéronautique',
    question:
      'Pourquoi le score NASA utilisé sur C-MAPSS FD001 est-il une métrique asymétrique ?',
    options: [
      'Il pénalise plus sévèrement une prédiction optimiste (RUL prédit > RUL réel, donc maintenance tardive) qu’une prédiction conservatrice',
      'Il ignore les erreurs inférieures à 20 cycles',
      'Il ne mesure que la variance des capteurs de pression',
      'Il privilégie les modèles linéaires au détriment des réseaux LSTM',
    ],
    correctIndex: 0,
    explanation:
      'En aéronautique, sous-estimer le RUL (alerte précoce) coûte une inspection anticipée, alors que le surestimer (d_i > 0) risque une panne catastrophique en vol. D’où la pénalité exponentielle plus forte exp(d/10)-1 vs exp(-d/13)-1.',
  },
  {
    id: 5,
    category: 'Architecture Hybride IA',
    question:
      'Que combine l’architecture gagnante Hybrid_LSTM_Attention sur C-MAPSS et sur le jeu Batteries Li-Ion ?',
    options: [
      'Un filtre de Kalman et une régression logistique binaire',
      'Un goulot d’étranglement séquentiel LSTM-Attention (32 dim.) fusionné avec des statistiques tabulaires de fenêtre dans XGBoost',
      'Deux forêts aléatoires entraînées indépendamment sans fenêtre temporelle',
      'Une FFT pure couplée à un réseau de neurones convolutif 3D',
    ],
    correctIndex: 1,
    explanation:
      'La couche d’attention pondère les capteurs pertinents par pas de temps, le LSTM extrait un vecteur latent compact (32 dimensions) de la dynamique temporelle, puis XGBoost fusionne cet embedding avec les statistiques de fenêtre (last, mean, std, trend) pour une régression très robuste.',
  },
  {
    id: 6,
    category: 'Batteries Li-Ion',
    question:
      'Quel critère définit généralement la fin de vie (EOL) d’une batterie Li-Ion dans le benchmark NASA PCoE utilisé ici ?',
    options: [
      'Une température interne supérieure à 30 °C',
      'Une chute de la capacité sous 1,4 Ah (soit 70 % de SOH par rapport à Q0 = 2,0 Ah)',
      'Une tension à vide nulle après 10 cycles',
      'Une augmentation de 5 % du temps de charge',
    ],
    correctIndex: 1,
    explanation:
      'Pour une batterie nominale Q0 = 2,0 Ah, le seuil EOL conventionnel est fixé à 70 % de State of Health (SOH), soit 1,4 Ah.',
  },
  {
    id: 7,
    category: 'Maintenance 4.0 & Capteurs',
    question:
      'Quelle technique est la plus adaptée pour détecter précocement un défaut localisé sur la bague externe d’un roulement (BPFO) noyé dans le bruit mécanique ?',
    options: [
      'La simple mesure de température ambiante journalière',
      'L’analyse d’enveloppe spectrale haute fréquence et le kurtosis vibratoire',
      'L’inspection visuelle mensuelle à l’arrêt',
      'Le comptage d’heures de marche uniquement',
    ],
    correctIndex: 1,
    explanation:
      'Les chocs périodiques d’un défaut de roulement excitent les résonances haute fréquence. La démodulation d’enveloppe spectrale et le kurtosis isolent ces chocs impulsifs bien avant l’échauffement thermique.',
  },
  {
    id: 8,
    category: 'Lean Maintenance',
    question:
      'Comment s’exprime le Taux de Rendement Synthétique (TRS / OEE) au cœur de la démarche TPM ?',
    options: [
      'TRS = Disponibilité + Performance + Qualité',
      'TRS = Disponibilité × Performance × Qualité',
      'TRS = MTBF / Coût de maintenance',
      'TRS = (Temps d’arrêt / Temps d’ouverture) × 100',
    ],
    correctIndex: 1,
    explanation:
      'Le TRS (OEE) est le produit des trois taux : Disponibilité (pertes d’arrêts/pannes), Performance (micro-arrêts et sous-vitesse) et Qualité (rebuts/retouches).',
  },
  {
    id: 9,
    category: 'Normes & GMAO 4.0',
    question:
      'Quelle norme internationale définit la terminologie officielle de la maintenance et ses indicateurs clés (corrective, préventive, conditionnelle, prévisionnelle) ?',
    options: [
      'ISO 9001',
      'NF EN 13306 (AFNOR / CEN)',
      'IEC 61508 uniquement',
      'IEEE 802.11',
    ],
    correctIndex: 1,
    explanation:
      'La norme européenne et française NF EN 13306 fixe le vocabulaire de référence de la maintenance, tandis que la série ISO 55000 encadre le management des actifs (Asset Management).',
  },
  {
    id: 10,
    category: 'Management Énergétique',
    question:
      'Dans la norme ISO 50001, à quoi sert la Situation Énergétique de Référence (SER / EnB) ?',
    options: [
      'À remplacer la GMAO pour le stock de pièces de rechange',
      'À fournir une base quantitative de comparaison pour mesurer l’amélioration des IPE (EnPI) après actions de maintenance ou de maîtrise énergétique',
      'À certifier uniquement les panneaux photovoltaïques',
      'À calculer l’indice de réfraction des capteurs infrarouges',
    ],
    correctIndex: 1,
    explanation:
      'La SER (Baseline énergétique) sert de référence normalisée permettant de suivre objectivement l’évolution des Indicateurs de Performance Énergétique (IPE) au sein du cycle PDCA ISO 50001.',
  },
];
