export type SegmentType = 'rule_based' | 'real_time' | 'ai_based';
export type SegmentStatus = 'Active' | 'Draft' | 'Paused' | 'Archived';
export type RefreshType = 'Static' | 'Daily' | 'Real-time' | 'Weekly';

export interface Segment {
  id: string;
  name: string;
  owner: string;
  segmentType: SegmentType;
  status: SegmentStatus;
  productVertical: string;
  refreshType: RefreshType;
  playerCount: number;
  entryRate: number;
  exitRate: number;
  createdAt: string;
  lastRefreshed: string;
}

export interface StatCardProps {
  label: string;
  value: string | number;
  color: string;
  icon: string;
}

// ─── Wizard form step interfaces ──────────────────────────────────────────────

export interface SegmentIdentityData {
  name?: string;
  owner?: string;
  purpose?: string;
  productVertical?: string;
  description?: string;
}

export interface SegmentTypeData {
  segmentType?: 'rule_based' | 'real_time' | 'ai_based';
}

export interface RuleBasedConditionData {
  conditions?: string;
  quick_rg_flag?: string;
  quick_kyc_status?: string;
  quick_payment_method?: string;
  quick_bonus_abuse_flag?: string;
}

export interface DynamicConditionData {
  trigger_metric?: string;
  event_source?: string;
  operator?: string;
  threshold_value?: number;
  cooldown_minutes?: number;
  entry_condition?: string;
  exit_condition?: string;
  alert_on_entry?: string;
}

export interface AiConditionData {
  ai_model?: 'ltv_model' | 'churn_model' | 'bonus_cluster' | 'vip_ascent' | 'dormant_pool';
  score_threshold_override?: number;
  lookback_window?: '14d' | '30d' | '60d' | '90d';
  min_data_points?: number;
  exclude_new_players?: string;
  confidence_threshold?: number;
}

export interface SegmentDeliveryData {
  refreshType?: string;
  deliveryChannel?: string;
  currency?: string;
  country?: string;
}

export interface SegmentOptionsData {
  dryRun?: boolean;
  csvExport?: boolean;
  versioning?: boolean;
  excludeSelfExcluded?: boolean;
  excludeKyc?: boolean;
  gdpr?: boolean;
}

export type SegmentFormData = SegmentIdentityData &
  SegmentTypeData &
  RuleBasedConditionData &
  DynamicConditionData &
  AiConditionData &
  SegmentDeliveryData &
  SegmentOptionsData;

export interface SnackbarState {
  open: boolean;
  message: string;
  severity: 'success' | 'error' | 'info' | 'warning';
}

export interface UseWizardFormReturn {
  formData: SegmentFormData;
  onChange: (key: keyof SegmentFormData, value: string | number | boolean) => void;
  activeStep: number;
  handleNext: () => void;
  handleBack: () => void;
  handleFinish: () => void;
  canProceed: boolean;
  isLastStep: boolean;
  snackbar: SnackbarState;
  closeSnackbar: () => void;
}
