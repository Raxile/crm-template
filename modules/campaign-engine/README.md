# Campaign Engine

A 5-step wizard for creating and managing campaigns in the CRM platform. Supports one-shot broadcasts, triggered event-based campaigns, drip sequences, A/B tests, and recurring campaigns across Email, SMS, Push, In-app, and Retargeting channels.

---

## Directory structure

```
modules/campaign-engine/
├── index.tsx                          # List page entry — "Create Campaign" CTA
├── types.ts                           # All shared TypeScript types and interfaces
├── constant/
│   └── index.ts                       # Wizard step definitions (CAMPAIGN_WIZARD_STEPS)
├── hooks/
│   └── useWizardForm.ts               # Wizard state — formData, activeStep, navigation
└── components/
    ├── CampaignWizard.tsx             # Root wizard shell (stepper + step router)
    └── steps/
        ├── CampaignBasicsStep.tsx     # Step 1 — Name, type, status, owner
        ├── CampaignAudienceStep.tsx   # Step 2 — Segment, filters, exclusions
        ├── CampaignChannelsStep.tsx   # Step 3 — Channel selection and content
        ├── CampaignABTestStep.tsx     # Step 4 — Variants, KPIs, goal events
        └── CampaignScheduleStep.tsx   # Step 5 — Send time, timezone, drip steps
```

---

## Wizard steps

| # | Label | Component | Key fields |
|---|-------|-----------|------------|
| 1 | Basic details | `CampaignBasicsStep` | Name, type, status, owner, kafka event, cooldown, recurrence |
| 2 | Audience | `CampaignAudienceStep` | Segment, snapshot, deposits, LTV, VIP tier, exclusions, holdout |
| 3 | Channel & content | `CampaignChannelsStep` | Channels, provider config, message content per channel |
| 4 | A/B & Goal | `CampaignABTestStep` | Variants, traffic split, significance, KPI, goal event |
| 5 | Schedule | `CampaignScheduleStep` | Send datetime, timezone, quiet hours, expiry, drip steps |

---

## Step 1 — Basic details

`campaignType` drives conditional field rendering:

| Type | Extra fields |
|------|-------------|
| `Triggered / event-based` | `kafkaEvent`, `cooldown` |
| `Recurring` | `recurrence`, `audienceRefresh` |
| All others | — |

**Campaign types:** `One-shot broadcast` · `Triggered / event-based` · `Drip sequence` · `A/B test` · `Recurring`

**Statuses:** `Draft` · `Active` · `Paused` · `Archived`

---

## Step 2 — Audience

| Field | Type | Notes |
|-------|------|-------|
| `segment` | chip select | Predefined segment options |
| `audienceSnapshot` | select | `Dynamic` — updates at send time · `Static` — frozen at creation |
| `minDeposits` | number | Minimum deposit count filter |
| `minLtv` | number | Minimum lifetime value (USD) |
| `vipTier` | select | `Any` · `Bronze` · `Silver` · `Gold` · `Platinum` |
| `language` | select | Player preferred language |
| `countries` | text | Comma-separated 2-letter codes |
| `exclusions` | chip multi-select | `Self-excluded` · `VIP managed` · `Recent campaign recipients` · `High-risk players` |
| `holdoutGroup` | toggle | Reserve 5% as a control group |

---

## Step 3 — Channels & content

Multi-select chips drive which channel sections appear. Each selected channel renders its own config block:

| Channel | Fields |
|---------|--------|
| **Email** | `emailProvider`, `emailFrom`, `emailSubject`, `emailContent` |
| **SMS** | `smsProvider`, `smsSender`, `smsBody` (with 160-char counter) |
| **Push** | `pushTitle`, `pushBody`, `pushLink`, `pushOffer` |
| **In-app** | `inappFormat`, `inappTrigger`, `inappContent` |
| **Retargeting** | `retargetPlatform`, `retargetSync` |

---

## Step 4 — A/B & Goal

Variants are added as an array of `ABVariant` objects:

```ts
interface ABVariant {
  label: string;       // e.g. "Variant A (Control)"
  description: string;
  split: number;       // traffic percentage
}
```

| Field | Notes |
|-------|-------|
| `variants` | 2–5 variants; first is always the control |
| `significance` | `p < 0.05` (recommended) · `p < 0.01` · `p < 0.1` |
| `autoSendWinner` | Automatically send winning variant when significant |
| `kpi` | `Conversion rate` · `Deposit amount` · `Bonus uptake` · `Session duration` · `NGR` |
| `goalEvent` | `Deposit made` · `Game played` · `Bonus claimed` · `Withdrawal` · `VIP upgrade` |
| `attributionWindow` | Hours to attribute a conversion; recommended 1–6h Push/SMS, 12–24h Email |

---

## Step 5 — Schedule

| Field | Notes |
|-------|-------|
| `sendDateTime` | ISO datetime string via `DateTimePicker` |
| `timezone` | Defaults to `UTC`; supports player local time via toggle |
| `playerLocalTime` | Toggle — delivers in each player's local timezone |
| `quietHours` | Toggle — suppresses sends between 22:00–08:00 |
| `expiry` | ISO datetime string — campaign stops sending after this time |
| `maxSends` | Max sends per player across campaign lifetime |
| `dripSteps` | Array of `DripStep` — only rendered when `campaignType === "Drip sequence"` |

**Drip step shape:**

```ts
interface DripStep {
  label: string;    // e.g. "Day 3"
  delay: number;    // delay in days from campaign start
  time: string;     // send time "HH:MM:SS"
  purpose: string;  // internal description
}
```

---

## State — `useWizardForm`

```ts
import useWizardForm from '@/modules/campaign-engine/hooks/useWizardForm';

const { formData, onChange, activeStep, handleNext, handleBack, handleFinish, canProceed, isLastStep } = useWizardForm();
```

### `onChange` signature

```ts
onChange(key: keyof CampaignFormData, value: CampaignFormValue): void
```

### `CampaignFormValue`

```ts
type CampaignFormValue =
  | string
  | number
  | boolean
  | string[]
  | ABVariant[]
  | DripStep[];
```

---

## Types (`types.ts`)

All shared types are exported from `modules/campaign-engine/types.ts`:

```ts
import type {
  CampaignFormData,
  CampaignFormValue,
  StepProps,
  ABVariant,
  DripStep,
  CampaignType,
  CampaignStatus,
  AudienceSnapshot,
} from '@/modules/campaign-engine/types';
```

Every step component accepts `StepProps`:

```ts
interface StepProps {
  formData: CampaignFormData;
  onChange: (key: keyof CampaignFormData, value: CampaignFormValue) => void;
}
```

---

## Routing

| Path | Component |
|------|-----------|
| `/campaign-engine` | `modules/campaign-engine/index.tsx` — list page |
| `/campaign-engine/add` | `CampaignWizard` — create new campaign |
