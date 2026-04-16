# Segment Engine

A 5-step wizard for creating and managing player segments in the CRM platform. Supports rule-based static filters, dynamic real-time event-driven segments, and AI/ML predictive cohorts.

---

## Directory structure

```
modules/segment-engine/
├── index.tsx                          # List page entry — "Create Segment" CTA
├── constant/
│   ├── index.ts                       # Wizard step definitions (SEGMENTATION_WIZARD_STEPS)
│   └── step3Fields.ts                 # Field configs + types for all 3 condition variants
├── hooks/
│   └── useWizardForm.ts               # Wizard state — formData, activeStep, navigation
└── components/
    ├── SegmentWizard.tsx              # Root wizard shell (stepper + step router)
    └── steps/
        ├── SegmentIdentity.tsx        # Step 1 — Name, owner, purpose, product vertical
        ├── SegmentType.tsx            # Step 2 — Segment type selector
        ├── SegmentCondition.tsx       # Step 3 — Conditions (type-driven, see below)
        ├── SegmentDeliveryStep.tsx    # Step 4 — Refresh schedule, delivery channel, currency
        └── SegmentOptionsComplianceStep.tsx  # Step 5 — Options, RG/KYC/GDPR compliance
```

---

## Wizard steps

| # | Label | Component | Key fields |
|---|-------|-----------|------------|
| 1 | Segment identity | `SegmentIdentity` | Name, Owner/Team, Purpose, Product Vertical, Description |
| 2 | Segment type | `SegmentType` | `segmentType`: `rule_based` · `real_time` · `ai_based` |
| 3 | Conditions | `SegmentCondition` | Varies by segment type — see below |
| 4 | Refresh & delivery | `SegmentDeliveryStep` | Refresh schedule, Push channel, Currency, Country |
| 5 | Options & compliance | `SegmentOptionsComplianceStep` | Dry-run, CSV export, Versioning, RG/KYC/GDPR toggles |

---

## Step 3 — Conditions

`SegmentCondition` reads `formData.segmentType` and renders one of three layouts.

### 3A — Rule-based (`rule_based`)

A nested condition builder (`conditionBuilder` field type) backed by `STEP_3_RULE_BASED_FIELDS`.

**Condition builder capabilities:**
- AND / OR group logic toggle on every group
- Dimension → operator → value row per rule
- Add / remove individual rules
- Nested groups up to **depth 3** (`maxDepth: 3`, `allowNestedGroups: true`)
- Value input adapts to the selected dimension's `valueType`:

| `valueType` | Operator | Renders |
|-------------|----------|---------|
| `between` | any | Two number inputs (Min / Max) |
| `date` | `between` | Two date pickers |
| `date` | `before` / `after` | Single date picker |
| `date` | `within last` | Number input (days) |
| `number` | any | Single number input |
| `select` | any | Dropdown |
| `multiselect` | any | Chip-toggle row |

**Available dimensions (17 total):**

| Dimension | Operators | Value type |
|-----------|-----------|------------|
| Total deposits (30d) | `>` `<` `=` `>=` `<=` `between` | between |
| Last login | `before` `after` `within last` | date |
| VIP level | `is` `is not` `in list` | multiselect |
| Country / GEO | `in` `not in` | multiselect |
| Games played (count) | `>=` `<=` `=` `>` | number |
| Preferred payment | `is` `is not` | select |
| Bonus usage | `redeemed` `not redeemed` `abused` `wagered <` | select |
| Fraud score | `>` `<` `between` `crosses above` | number |
| KYC status | `is` `is not` | select |
| Wallet balance | `>` `<` `between` `=` | between |
| Withdrawals (30d) | `>=` `<=` `=` | number |
| Session duration (avg min) | `>` `<` `between` | between |
| Currency | `is` `in` | multiselect |
| Registration date | `before` `after` `between` | date |
| Device type | `is` `is not` | select |
| Responsible gambling flag | `is` `is not` | select |
| Bonus abuse flag | `is` | select |

**Quick filters** (select fields rendered below the builder):
`quick_rg_flag` · `quick_kyc_status` · `quick_payment_method` · `quick_bonus_abuse_flag`

---

### 3B — Dynamic real-time (`real_time`)

Event-driven segment backed by `STEP_3_DYNAMIC_FIELDS`.

| Field | Type | Notes |
|-------|------|-------|
| `trigger_metric` | select | Fraud score, Deposit velocity (1h), Churn probability score… |
| `event_source` | select | Player event stream, Risk engine, Payment gateway… |
| `operator` | select | crosses above · crosses below · equals · changes |
| `threshold_value` | number | Required |
| `cooldown_minutes` | number | Min re-entry gap |
| `entry_condition` | select | Immediately · After N events · After sustained duration |
| `exit_condition` | select | Metric falls below · Manually · After cooldown |
| `alert_on_entry` | toggle | Notify CRM team on player entry |

---

### 3C — AI-based (`ai_based`)

Predictive cohort backed by `STEP_3_AI_FIELDS`. The model selector renders as rich clickable cards.

| Field | Type | Notes |
|-------|------|-------|
| `ai_model` | radio (cards) | 5 ML models — see below |
| `score_threshold_override` | number | 0–100; overrides model default |
| `lookback_window` | select | 14d · 30d · 60d · 90d |
| `min_data_points` | number | Default: 10 |
| `exclude_new_players` | toggle | Exclude players < 30 days old |
| `confidence_threshold` | number | 0–100 |

**Available models (`AI_MODEL_META`):**

| Value | Label | Description |
|-------|-------|-------------|
| `ltv_model` | High-value predictor | Top 10% by 90-day LTV score |
| `churn_model` | Churn risk cohort | Churn probability > 70% in 14 days |
| `bonus_cluster` | Bonus seeker cluster | K-means: deposits only during bonuses |
| `vip_ascent` | VIP ascent candidates | Trending up in deposits/sessions, not yet VIP |
| `dormant_pool` | Dormant re-engagement | 30–90 days inactive with high prior RFM |

---

## State — `useWizardForm`

```ts
import useWizardForm from '@/modules/segment-engine/hooks/useWizardForm';

const { formData, onChange, activeStep, handleNext, handleBack, handleFinish, canProceed, isLastStep } = useWizardForm();
```

### `SegmentFormData`

The form state is the intersection of all per-step interfaces:

```ts
type SegmentFormData =
  & SegmentIdentityData       // name, owner, purpose, productVertical, description
  & SegmentTypeData           // segmentType
  & RuleBasedConditionData    // conditions (JSON), quick_* fields
  & DynamicConditionData      // trigger_metric, threshold_value, cooldown_minutes…
  & AiConditionData           // ai_model, lookback_window, confidence_threshold…
  & SegmentDeliveryData       // refreshType, deliveryChannel, currency, country
  & SegmentOptionsData        // dryRun, csvExport, versioning, excludeSelfExcluded…
```

All fields are optional — the form starts empty and is populated step by step.

### `onChange` signature

```ts
onChange(key: keyof SegmentFormData, value: string | number | boolean): void
```

Toggle fields in Step 5 pass `boolean` directly. Condition-builder state is serialised to JSON string and stored in `conditions`.

---

## Field config types (`step3Fields.ts`)

```ts
type FieldType = 'text' | 'select' | 'multiselect' | 'number' | 'date'
               | 'toggle' | 'radio' | 'conditionBuilder' | 'nestedConditionGroup';

interface WizardField {
  name: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  description?: string;
  required?: boolean;
  options?: FieldOption[];
  defaultValue?: unknown;
  conditionConfig?: { dimensions, defaultGroup, maxDepth, allowNestedGroups };
  validation?: { min?, max?, message? };
}
```

`resolveFields(segmentType)` — exported from `SegmentCondition.tsx`, returns the correct `WizardField[]` for a given segment type string.

---

## Routing

| Path | Component |
|------|-----------|
| `/segment-engine` | `modules/segment-engine/index.tsx` — list page |
| `/segment-engine/add` | `SegmentWizard` — create new segment |
