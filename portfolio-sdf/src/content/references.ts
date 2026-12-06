export interface IeeeReference {
  num: number;
  citation: string;
}

export const IEEE_REFERENCES: IeeeReference[] = [
  {
    num: 1,
    citation:
      'A. Saxena, K. Goebel, D. Simon, and N. Eklund, "Damage Propagation Modeling for Aircraft Engine Run-to-Failure Simulation," in Proc. 1st Int. Conf. Prognostics and Health Management (PHM08), Denver, CO, USA, Oct. 2008.',
  },
  {
    num: 2,
    citation:
      'B. Saha and K. Goebel, "Battery Data Set," NASA Prognostics Data Repository, NASA Ames Research Center, Moffett Field, CA, USA, 2007.',
  },
  {
    num: 3,
    citation:
      'P. Nectoux et al., "PRONOSTIA: An Experimental Platform for Bearings Accelerated Degradation Tests," in Proc. IEEE Int. Conf. Prognostics and Health Management (PHM), Denver, CO, USA, 2012.',
  },
  {
    num: 4,
    citation:
      'X. Hu, L. Xu, X. Lin, and M. Pecht, "Battery Lifetime Prognostics," Joule, vol. 4, no. 2, pp. 310–346, Feb. 2020.',
  },
  {
    num: 5,
    citation:
      'W. Q. Meeker and L. A. Escobar, Statistical Methods for Reliability Data. New York, NY, USA: Wiley, 1998.',
  },
  {
    num: 6,
    citation: 'P. Lyonnet, Ingénierie de la fiabilité. Paris, France: Lavoisier Tec & Doc, 2006.',
  },
  {
    num: 7,
    citation:
      'J.-F. Aubry and A. Leroy, Fiabilité, maintenabilité, disponibilité, sécurité : données, méthodes, applications. Paris, France: Lavoisier, 2012.',
  },
  {
    num: 8,
    citation:
      'ISO 55000:2014 (Asset Management) & ISO 50001:2018 (Energy Management Systems).',
  },
  {
    num: 9,
    citation:
      'MathWorks, Statistics and Machine Learning Toolbox & Predictive Maintenance Toolbox Documentation, R2024b/R2025b.',
  },
];

export const USEFUL_LINKS = [
  {
    title: 'NASA PCoE Prognostics Data Repository',
    desc: 'Jeux de données officiels C-MAPSS et Batteries Li-Ion pour la recherche PHM.',
    url: 'https://www.nasa.gov/intelligent-systems-division/discovery-and-systems-health/pcoe/pcoe-data-set-repository/',
  },
  {
    title: 'MathWorks Predictive Maintenance Toolbox',
    desc: 'Documentation officielle : Diagnostic Feature Designer, RUL predictors et modèles de dégradation.',
    url: 'https://www.mathworks.com/products/predictive-maintenance.html',
  },
  {
    title: 'Kaggle — Plateforme d’entraînement GPU & Benchmarks',
    desc: 'Environnement d’exécution des expérimentations C-MAPSS FD001, FMDS et Batteries Li-Ion.',
    url: 'https://www.kaggle.com/datasets',
  },
  {
    title: 'Stack Open-Source Python & Web',
    desc: 'TensorFlow/Keras, XGBoost, SciPy, scikit-learn, React, Vite, Tailwind CSS, Recharts, Lucide React.',
    url: 'https://recharts.org/',
  },
];
