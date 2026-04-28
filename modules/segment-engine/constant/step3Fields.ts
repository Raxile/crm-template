// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

export type FieldType =
  | 'text'
  | 'select'
  | 'multiselect'
  | 'number'
  | 'date'
  | 'toggle'
  | 'radio'
  | 'conditionBuilder'
  | 'nestedConditionGroup';

export type LogicOperator = 'AND' | 'OR';

export interface FieldOption {
  label: string;
  value: string;
}

export interface ConditionRule {
  id: string;
  dimension: string;
  operator: string;
  value: string | number | string[];
  logic: LogicOperator;
}

export interface ConditionGroup {
  id: string;
  logic: LogicOperator;
  rules: ConditionRule[];
  groups?: ConditionGroup[];
}

export interface ConditionDimension {
  value: string;
  label: string;
  operators: string[];
  valueType: 'text' | 'number' | 'select' | 'multiselect' | 'date' | 'between';
  options?: FieldOption[];
}

export interface WizardField {
  name: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  description?: string;
  required?: boolean;
  options?: FieldOption[];
  defaultValue?: unknown;
  conditionConfig?: {
    dimensions: ConditionDimension[];
    defaultGroup: ConditionGroup;
    maxDepth: number;
    allowNestedGroups: boolean;
  };
  validation?: {
    min?: number;
    max?: number;
    message?: string;
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// STEP 3A — Rule-based conditions
// ─────────────────────────────────────────────────────────────────────────────

export const STEP_3_RULE_BASED_FIELDS: WizardField[] = [
  {
    name: 'conditions',
    label: 'Segment Conditions',
    type: 'conditionBuilder',
    required: true,
    description:
      'Build your segment using AND / OR logic across player dimensions. Nest groups up to 3 levels deep.',
    conditionConfig: {
      maxDepth: 3,
      allowNestedGroups: true,
      defaultGroup: {
        id: 'a3f1c2d4-88be-4e10-b9c7-1f2e3d4a5b6c',
        logic: 'AND',
        rules: [
          {
            id: '550e8400-e29b-41d4-a716-446655440001',
            dimension: 'total_deposits_30d',
            operator: '>=',
            value: 500,
            logic: 'AND',
          },
          {
            id: '550e8400-e29b-41d4-a716-446655440002',
            dimension: 'vip_level',
            operator: 'in list',
            value: ['Gold', 'Platinum', 'Diamond'],
            logic: 'AND',
          },
        ],
      },
      dimensions: [
        {
          value: 'total_deposits_30d',
          label: 'Total deposits (30d)',
          operators: ['>', '<', '=', '>=', '<=', 'between'],
          valueType: 'between',
        },
        {
          value: 'last_login',
          label: 'Last login',
          operators: ['before', 'after', 'within last'],
          valueType: 'date',
        },
        {
          value: 'vip_level',
          label: 'VIP level',
          operators: ['is', 'is not', 'in list'],
          valueType: 'multiselect',
          options: [
            { label: 'Bronze', value: 'Bronze' },
            { label: 'Silver', value: 'Silver' },
            { label: 'Gold', value: 'Gold' },
            { label: 'Platinum', value: 'Platinum' },
            { label: 'Diamond', value: 'Diamond' },
          ],
        },
        {
          value: 'country',
          label: 'Country / GEO',
          operators: ['in', 'not in'],
          valueType: 'multiselect',
          options: [
            { label: 'United Kingdom', value: 'GB' },
            { label: 'Germany', value: 'DE' },
            { label: 'Austria', value: 'AT' },
            { label: 'Switzerland', value: 'CH' },
            { label: 'Canada', value: 'CA' },
            { label: 'New Zealand', value: 'NZ' },
            { label: 'Finland', value: 'FI' },
            { label: 'Norway', value: 'NO' },
            { label: 'Sweden', value: 'SE' },
          ],
        },
        {
          value: 'games_played_count',
          label: 'Games played (count)',
          operators: ['>=', '<=', '=', '>'],
          valueType: 'number',
        },
        {
          value: 'preferred_payment',
          label: 'Preferred payment',
          operators: ['is', 'is not'],
          valueType: 'select',
          options: [
            { label: 'Card', value: 'card' },
            { label: 'Crypto', value: 'crypto' },
            { label: 'Bank transfer', value: 'bank_transfer' },
            { label: 'E-wallet', value: 'e_wallet' },
            { label: 'Open banking', value: 'open_banking' },
          ],
        },
        {
          value: 'bonus_usage',
          label: 'Bonus usage',
          operators: ['redeemed', 'not redeemed', 'abused', 'wagered <'],
          valueType: 'select',
          options: [
            { label: 'Redeemed', value: 'redeemed' },
            { label: 'Not redeemed', value: 'not_redeemed' },
            { label: 'Abused', value: 'abused' },
            { label: 'Wagered below threshold', value: 'wagered_below' },
          ],
        },
        {
          value: 'fraud_score',
          label: 'Fraud score',
          operators: ['>', '<', 'between', 'crosses above'],
          valueType: 'number',
        },
        {
          value: 'kyc_status',
          label: 'KYC status',
          operators: ['is', 'is not'],
          valueType: 'select',
          options: [
            { label: 'Verified', value: 'verified' },
            { label: 'Pending', value: 'pending' },
            { label: 'Failed', value: 'failed' },
            { label: 'Enhanced DD', value: 'enhanced_dd' },
          ],
        },
        {
          value: 'wallet_balance',
          label: 'Wallet balance',
          operators: ['>', '<', 'between', '='],
          valueType: 'between',
        },
        {
          value: 'withdrawals_30d',
          label: 'Withdrawals (30d)',
          operators: ['>=', '<=', '='],
          valueType: 'number',
        },
        {
          value: 'session_duration_avg',
          label: 'Session duration (avg min)',
          operators: ['>', '<', 'between'],
          valueType: 'between',
        },
        {
          value: 'currency',
          label: 'Currency',
          operators: ['is', 'in'],
          valueType: 'multiselect',
          options: [
            { label: 'GBP', value: 'GBP' },
            { label: 'EUR', value: 'EUR' },
            { label: 'USD', value: 'USD' },
            { label: 'CAD', value: 'CAD' },
            { label: 'BTC', value: 'BTC' },
            { label: 'ETH', value: 'ETH' },
            { label: 'USDT', value: 'USDT' },
          ],
        },
        {
          value: 'registration_date',
          label: 'Registration date',
          operators: ['before', 'after', 'between'],
          valueType: 'date',
        },
        {
          value: 'device_type',
          label: 'Device type',
          operators: ['is', 'is not'],
          valueType: 'select',
          options: [
            { label: 'Mobile', value: 'mobile' },
            { label: 'Desktop', value: 'desktop' },
            { label: 'Tablet', value: 'tablet' },
          ],
        },
        {
          value: 'rg_flag',
          label: 'Responsible gambling flag',
          operators: ['is', 'is not'],
          valueType: 'select',
          options: [
            { label: 'None', value: 'none' },
            { label: 'Self-excluded', value: 'self_excluded' },
            { label: 'Cooling-off', value: 'cooling_off' },
            { label: 'Deposit limit set', value: 'deposit_limit_set' },
          ],
        },
        {
          value: 'bonus_abuse_flag',
          label: 'Bonus abuse flag',
          operators: ['is'],
          valueType: 'select',
          options: [
            { label: 'Clean', value: 'clean' },
            { label: 'Suspected', value: 'suspected' },
            { label: 'Confirmed', value: 'confirmed' },
          ],
        },
      ],
    },
  },

  // ── Quick-filter fields ────────────────────────────────────────────────────

  {
    name: 'quick_rg_flag',
    label: 'Responsible gambling flag',
    type: 'select',
    placeholder: 'Filter by RG status',
    description:
      'Quickly exclude or target players with an active responsible gambling restriction.',
    options: [
      { label: 'Any', value: '' },
      { label: 'None', value: 'none' },
      { label: 'Self-excluded', value: 'self_excluded' },
      { label: 'Cooling-off', value: 'cooling_off' },
      { label: 'Deposit limit set', value: 'deposit_limit_set' },
    ],
  },
  {
    name: 'quick_kyc_status',
    label: 'KYC / AML status',
    type: 'select',
    placeholder: 'Filter by KYC / AML status',
    description: 'Restrict segment to players at a specific KYC verification stage.',
    options: [
      { label: 'Any', value: '' },
      { label: 'Verified', value: 'verified' },
      { label: 'Pending', value: 'pending' },
      { label: 'Failed', value: 'failed' },
      { label: 'Enhanced DD', value: 'enhanced_dd' },
    ],
  },
  {
    name: 'quick_payment_method',
    label: 'Payment method',
    type: 'select',
    placeholder: 'Filter by preferred payment method',
    description: "Narrow the segment by the player's most frequently used deposit method.",
    options: [
      { label: 'Any', value: '' },
      { label: 'Card', value: 'card' },
      { label: 'Crypto', value: 'crypto' },
      { label: 'Bank transfer', value: 'bank_transfer' },
      { label: 'E-wallet', value: 'e_wallet' },
      { label: 'Open banking', value: 'open_banking' },
    ],
  },
  {
    name: 'quick_bonus_abuse_flag',
    label: 'Bonus abuse flag',
    type: 'select',
    placeholder: 'Filter by bonus abuse flag',
    description: 'Target or exclude players flagged by the bonus integrity system.',
    options: [
      { label: 'Any', value: '' },
      { label: 'Clean', value: 'clean' },
      { label: 'Suspected', value: 'suspected' },
      { label: 'Confirmed', value: 'confirmed' },
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// STEP 3B — Dynamic real-time conditions
// ─────────────────────────────────────────────────────────────────────────────

export const STEP_3_DYNAMIC_FIELDS: WizardField[] = [
  {
    name: 'trigger_metric',
    label: 'Trigger metric',
    type: 'select',
    required: true,
    placeholder: 'Select the metric to watch',
    description: 'The real-time signal that will trigger player entry into this segment.',
    options: [
      { label: 'Fraud score', value: 'fraud_score' },
      { label: 'Deposit velocity (1h)', value: 'deposit_velocity_1h' },
      { label: 'Session frequency', value: 'session_frequency' },
      { label: 'Churn probability score', value: 'churn_probability_score' },
      { label: 'Bonus abuse score', value: 'bonus_abuse_score' },
      { label: 'Wallet balance delta', value: 'wallet_balance_delta' },
      { label: 'Login anomaly score', value: 'login_anomaly_score' },
      { label: 'RG risk score', value: 'rg_risk_score' },
    ],
  },
  {
    name: 'event_source',
    label: 'Event source',
    type: 'select',
    required: true,
    placeholder: 'Select the upstream event source',
    description: 'The system that emits the metric events consumed by this segment.',
    options: [
      { label: 'Player event stream', value: 'player_event_stream' },
      { label: 'Risk engine', value: 'risk_engine' },
      { label: 'Payment gateway', value: 'payment_gateway' },
      { label: 'Game server', value: 'game_server' },
      { label: 'KYC provider', value: 'kyc_provider' },
    ],
  },
  {
    name: 'operator',
    label: 'Operator',
    type: 'select',
    required: true,
    placeholder: 'Select condition operator',
    description: 'How the live metric value is evaluated against the threshold.',
    options: [
      { label: 'Crosses above', value: 'crosses_above' },
      { label: 'Crosses below', value: 'crosses_below' },
      { label: 'Equals', value: 'equals' },
      { label: 'Changes', value: 'changes' },
    ],
  },
  {
    name: 'threshold_value',
    label: 'Threshold value',
    type: 'number',
    required: true,
    placeholder: 'e.g. 60',
    description:
      'The numeric cutoff used with the selected operator to evaluate the trigger metric.',
  },
  {
    name: 'cooldown_minutes',
    label: 'Cooldown (minutes)',
    type: 'number',
    placeholder: 'e.g. 30',
    description: 'Minimum minutes before a player can re-enter this segment.',
  },
  {
    name: 'entry_condition',
    label: 'Entry condition',
    type: 'select',
    required: true,
    placeholder: 'When should a player enter?',
    description:
      'Defines how quickly or how many events are required before a player is added to this segment.',
    options: [
      { label: 'Immediately', value: 'immediately' },
      { label: 'After N events', value: 'after_n_events' },
      { label: 'After sustained duration', value: 'after_sustained_duration' },
    ],
  },
  {
    name: 'exit_condition',
    label: 'Exit condition',
    type: 'select',
    required: true,
    placeholder: 'When should a player exit?',
    description: 'Determines when a player is automatically removed from this dynamic segment.',
    options: [
      { label: 'When metric falls below threshold', value: 'metric_falls_below' },
      { label: 'Manually', value: 'manually' },
      { label: 'After cooldown expires', value: 'after_cooldown' },
    ],
  },
  {
    name: 'alert_on_entry',
    label: 'Alert on entry',
    type: 'toggle',
    defaultValue: false,
    description: 'Notify CRM team when a player enters this segment.',
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// STEP 3C — AI-based conditions
// ─────────────────────────────────────────────────────────────────────────────

export const STEP_3_AI_FIELDS: WizardField[] = [
  {
    name: 'ai_model',
    label: 'AI model',
    type: 'radio',
    required: true,
    description:
      'Select the predictive model that determines segment membership. Each model is retrained nightly on the full player dataset.',
    options: [
      {
        label: 'High-value predictor',
        value: 'ltv_model',
        // description stored as part of options metadata via label convention;
        // renderers may use FieldOption.description if extended — carried below.
      } as FieldOption & { description: string },
      {
        label: 'Churn risk cohort',
        value: 'churn_model',
      } as FieldOption & { description: string },
      {
        label: 'Bonus seeker cluster',
        value: 'bonus_cluster',
      } as FieldOption & { description: string },
      {
        label: 'VIP ascent candidates',
        value: 'vip_ascent',
      } as FieldOption & { description: string },
      {
        label: 'Dormant re-engagement',
        value: 'dormant_pool',
      } as FieldOption & { description: string },
    ],
    // Extended model metadata for richer UI rendering
    defaultValue: 'ltv_model',
  },
  {
    name: 'score_threshold_override',
    label: 'Score threshold override',
    type: 'number',
    placeholder: 'Leave blank for model default',
    description:
      "Override the model's default inclusion threshold. Set between 0–100; higher values produce a tighter, more precise cohort.",
    validation: { min: 0, max: 100, message: 'Threshold must be between 0 and 100.' },
  },
  {
    name: 'lookback_window',
    label: 'Lookback window',
    type: 'select',
    required: true,
    placeholder: 'Select data lookback period',
    description:
      'Historical window used to calculate model scores. Longer windows improve accuracy but may miss recent behavioural shifts.',
    options: [
      { label: '14 days', value: '14d' },
      { label: '30 days', value: '30d' },
      { label: '60 days', value: '60d' },
      { label: '90 days', value: '90d' },
    ],
    defaultValue: '30d',
  },
  {
    name: 'min_data_points',
    label: 'Minimum data points',
    type: 'number',
    description:
      'Minimum number of player events required for model scoring. Players below this threshold are excluded from the segment.',
    defaultValue: 10,
  },
  {
    name: 'exclude_new_players',
    label: 'Exclude new players',
    type: 'toggle',
    defaultValue: false,
    description:
      'Exclude players registered less than 30 days ago. Recommended for LTV and churn models that require established behavioural history.',
  },
  {
    name: 'confidence_threshold',
    label: 'Confidence threshold',
    type: 'number',
    placeholder: 'e.g. 75',
    description:
      'Minimum model confidence score (0–100). Players must meet this confidence level to be included in the segment.',
    validation: { min: 0, max: 100, message: 'Confidence threshold must be between 0 and 100.' },
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// AI model extended metadata (descriptions for radio option cards)
// ─────────────────────────────────────────────────────────────────────────────

export interface AiModelMeta {
  value: string;
  label: string;
  description: string;
}

export const AI_MODEL_META: AiModelMeta[] = [
  {
    value: 'ltv_model',
    label: 'High-value predictor',
    description: 'Top 10% of players ranked by 90-day LTV model score.',
  },
  {
    value: 'churn_model',
    label: 'Churn risk cohort',
    description: 'Players with churn probability > 70% in next 14 days.',
  },
  {
    value: 'bonus_cluster',
    label: 'Bonus seeker cluster',
    description: 'K-means clustering: deposits only when bonuses are active.',
  },
  {
    value: 'vip_ascent',
    label: 'VIP ascent candidates',
    description: 'Trending upward in deposits and session frequency, not yet VIP.',
  },
  {
    value: 'dormant_pool',
    label: 'Dormant re-engagement',
    description: '30–90 days inactive with previously high RFM scores.',
  },
];
