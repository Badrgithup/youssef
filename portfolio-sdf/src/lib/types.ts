export interface CmapssBenchmarkRow {
  model: string;
  seeds: number;
  val_rmse: number;
  test_rmse_mean: number;
  test_rmse_std: number;
  test_mae_mean: number;
  test_mae_std: number;
  nasa_score: number;
  ensemble_rmse: number;
  ensemble_mae: number;
  ensemble_score: number;
}

export interface CmapssTestEngine {
  engine_id: number;
  true_rul_capped: number;
  true_rul_raw: number;
  pred_best: number;
  pred_xgb: number;
  pred_lstm: number;
}

export interface CmapssResults {
  dataset: string;
  n_train_engines: number;
  n_test_engines: number;
  window_size: number;
  rul_cap: number;
  n_features: number;
  features: string[];
  best_model: string;
  benchmark: CmapssBenchmarkRow[];
  test_engines: CmapssTestEngine[];
}

export interface FmdsReliabilityResults {
  n_failed_train: number;
  n_censored_test: number;
  empirical_mttf_cycles: number;
  empirical_std_cycles: number;
  weibull_mle: {
    beta_shape: number;
    eta_scale: number;
    mttf_cycles: number;
    ks_statistic: number;
    ks_pvalue: number;
    interpretation: string;
  };
  weibull_mco: {
    beta_shape: number;
    eta_scale: number;
    ln_t: number[];
    ln_ln_inv: number[];
  };
  weibull_curves: {
    t: number[];
    survival_R_t: number[];
    hazard_h_t: number[];
  };
  kaplan_meier_nelson_aalen: {
    t: number[];
    survival_KM: number[];
    cum_hazard_NA: number[];
    survival_FH: number[];
  };
}

export interface BatteryModelMetric {
  name: string;
  mae: number;
  rmse: number;
  r2: number;
}

export interface BatteryPerTest {
  battery_id: number;
  true_rul: number;
  math_pred: number;
  ai_pred: number;
  math_abs_err: number;
  ai_abs_err: number;
}

export interface BatteryResults {
  dataset: string;
  equation: string;
  num_batteries_total: number;
  num_train_batteries: number;
  num_test_batteries: number;
  observation_cutoff_ratio: number;
  metrics: {
    mathematical_model: BatteryModelMetric;
    hybrid_ai_model: BatteryModelMetric;
  };
  per_battery_test: BatteryPerTest[];
  sample_capacity_fade: {
    battery_id: number;
    cutoff_cycle: number;
    eol_threshold: number;
    cycles: number[];
    actual_capacity: number[];
    math_fit_capacity: number[];
  };
}
