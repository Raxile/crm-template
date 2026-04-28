# Campaign Engine Module

A multi-step wizard for creating and managing campaigns. Campaigns are the delivery layer of the CRM — they take a segment (the who) and send messages or offers through one or more channels at the right time.

---

## Business Logic

### What problem this solves

Operators need to communicate with players in a targeted, compliant, and measurable way. A campaign wires together:

1. **Who** receives it — a player segment
2. **What** they receive — content per channel
3. **When** it sends — scheduling, triggers, or drip sequences
4. **How it's measured** — A/B test variants, KPIs, and conversion attribution

---

## Structure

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

## Step 1 — Basic Details (`CampaignBasicsStep`)

Defines the campaign type and its core identity. The type selection drives which additional fields appear.

### Campaign Types

| Type                      | Logic                                                                                           |
| ------------------------- | ----------------------------------------------------------------------------------------------- |
| `One-shot broadcast`      | Sent once to the full audience at a scheduled time. No recurrence or trigger.                   |
| `Triggered / event-based` | Fires when a specific Kafka event is emitted for a player. Cooldown prevents re-triggering.     |
| `Drip sequence`           | A series of timed messages sent days apart. Each step is configured in the Schedule step.       |
| `A/B test`                | Splits the audience across variants with different content/timing. Winner is identified by KPI. |
| `Recurring`               | Repeats on a defined schedule (weekly, monthly, etc.). Audience refreshes each run.             |

### Fields

| Field             | Type   | Visible when   | Description                                                                                                                                                                                                       |
| ----------------- | ------ | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `campaignName`    | string | always         | Campaign name shown in the list and reports                                                                                                                                                                       |
| `campaignType`    | enum   | always         | Determines scheduling and delivery logic                                                                                                                                                                          |
| `status`          | enum   | always         | `Draft`, `Active`, `Paused`, `Archived`                                                                                                                                                                           |
| `owner`           | string | always         | Operator team accountable for this campaign                                                                                                                                                                       |
| `kafkaEvent`      | select | Triggered only | Event that fires the campaign: `player.deposit`, `player.first_deposit`, `player.game_played`, `player.bonus_claimed`, `player.withdrawal`, `player.vip_upgrade`, `player.inactivity_7d`, `player.inactivity_30d` |
| `cooldown`        | select | Triggered only | Minimum gap before the same player can be triggered again: No cooldown, 1h, 24h, 7d, 30d                                                                                                                          |
| `recurrence`      | select | Recurring only | Schedule: Weekly Monday, Weekly Friday, Monthly 1st, Monthly last day, Custom cron                                                                                                                                |
| `audienceRefresh` | select | Recurring only | Whether the audience re-evaluates on each run: `Dynamic` or `Static`                                                                                                                                              |
| `description`     | string | always         | Internal notes                                                                                                                                                                                                    |
| `tags`            | string | always         | Comma-separated labels for filtering the campaign list                                                                                                                                                            |

---

## Step 2 — Audience (`CampaignAudienceStep`)

Selects the target player population and applies additional filters on top of the chosen segment.

| Field              | Description                                                                                                    |
| ------------------ | -------------------------------------------------------------------------------------------------------------- |
| `segment`          | The base segment from the Segment Engine (e.g. "New depositors last 7d", "High-value LTV > $500")              |
| `audienceSnapshot` | `Dynamic` — audience re-resolves at send time. `Static` — audience is frozen at campaign creation              |
| `minDeposits`      | Only include players with at least this many lifetime deposits                                                 |
| `minLtv`           | Only include players with lifetime value above this threshold (USD)                                            |
| `vipTier`          | Filter by VIP status: Any, Bronze, Silver, Gold, Platinum                                                      |
| `language`         | Filter by player preferred language                                                                            |
| `countries`        | Comma-separated ISO 2-letter country codes (e.g. `GB,DE,FR`)                                                   |
| `exclusions`       | Players to remove from the audience: Self-excluded, VIP managed, Recent campaign recipients, High-risk players |
| `holdoutGroup`     | Reserve ~5% of the audience as a control group — they receive nothing, used to measure true campaign lift      |

**Dynamic vs Static audience:**

- `Dynamic` ensures the latest player data is used — good for deposit-triggered campaigns
- `Static` locks the audience at creation — good for personalised one-shot campaigns where you need a fixed cohort

---

## Step 3 — Channels & Content (`CampaignChannelsStep`)

Selects delivery channels and configures provider settings and message content per channel. Only the selected channels render their config sections.

### Available Channels

| Channel         | Provider options       | Fields                                           |
| --------------- | ---------------------- | ------------------------------------------------ |
| **Email**       | SendGrid, Mailgun      | `emailFrom`, `emailSubject`, `emailContent`      |
| **SMS**         | Twilio, MessageBird    | `smsSender`, `smsBody` (160-char limit)          |
| **Push**        | —                      | `pushTitle`, `pushBody`, `pushLink`, `pushOffer` |
| **In-app**      | —                      | `inappFormat`, `inappTrigger`, `inappContent`    |
| **Retargeting** | Google Ads, Meta, Both | `retargetSync` (sync timing)                     |

### In-App Formats

- `Full-screen modal` — high-visibility interstitial
- `Bottom sheet` — less intrusive slide-up panel
- `Banner` — inline notification bar

### In-App Triggers

- `On app open` — shown immediately when player opens the app
- `Real-time WebSocket` — pushed to active session in real-time
- `On specific screen` — triggered when player navigates to a defined screen

---

## Step 4 — A/B Test & Goal (`CampaignABTestStep`)

Configures experiment variants and the success metric used to determine a winner.

### Variants

Each variant is an `ABVariant` object:

| Field         | Description                                                        |
| ------------- | ------------------------------------------------------------------ |
| `label`       | Variant name (e.g. "Variant A (Control)", "Variant B")             |
| `description` | What is different in this variant (e.g. "10% deposit match offer") |
| `split`       | Traffic percentage allocated to this variant                       |

Splits across all variants must total 100%. The first variant is always the control. Up to 5 variants are supported.

### Test Configuration

| Field               | Options                                                              | Description                                                                                                              |
| ------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `significance`      | `p < 0.05`, `p < 0.01`, `p < 0.1`                                    | Statistical significance threshold for declaring a winner                                                                |
| `autoSendWinner`    | boolean                                                              | Automatically send winning variant to the remaining audience once significance is reached                                |
| `kpi`               | Conversion rate, Deposit amount, Bonus uptake, Session duration, NGR | Primary metric used to evaluate variants                                                                                 |
| `goalEvent`         | Deposit made, Game played, Bonus claimed, Withdrawal, VIP upgrade    | The player action counted as a conversion                                                                                |
| `attributionWindow` | number (hours)                                                       | Time window after message delivery in which conversions are attributed. Recommended: 1–6h for Push/SMS, 12–24h for Email |

---

## Step 5 — Schedule (`CampaignScheduleStep`)

Controls exactly when and how the campaign delivers messages.

| Field             | Description                                                                                 |
| ----------------- | ------------------------------------------------------------------------------------------- |
| `sendDateTime`    | ISO datetime — when the campaign sends (or when the first drip step fires)                  |
| `timezone`        | Delivery timezone: UTC, UTC+0 London, UTC+1 Berlin/Paris, UTC-5 New York, UTC-8 Los Angeles |
| `playerLocalTime` | Deliver in each player's local timezone instead of a fixed timezone                         |
| `quietHours`      | Suppress sends between 22:00–08:00 in the player's timezone                                 |
| `expiry`          | ISO datetime — campaign stops sending after this time                                       |
| `maxSends`        | Maximum number of times a single player can receive this campaign across its lifetime       |
| `dripSteps`       | Array of timed messages — only visible when campaign type is `Drip sequence`                |

### Drip Sequence Logic

Each drip step defines one message in a sequence:

| Field     | Description                                      |
| --------- | ------------------------------------------------ |
| `label`   | Display name (auto-generated as "Day N")         |
| `delay`   | Days after campaign start when this step fires   |
| `time`    | Time of day to send (HH:MM:SS)                   |
| `purpose` | Operator note describing the intent of this step |

Steps are added dynamically. The delay auto-increments in 3-day intervals when adding new steps, but can be edited freely.

**Example drip for a welcome sequence:**

- Day 0 — Welcome message + deposit offer
- Day 3 — Reminder: offer expires soon
- Day 6 — Final nudge + free spins offer

---

## Key Types (`types.ts`)

```ts
type CampaignType =
  | 'One-shot broadcast'
  | 'Triggered / event-based'
  | 'Drip sequence'
  | 'A/B test'
  | 'Recurring';

type CampaignStatus = 'Draft' | 'Active' | 'Paused' | 'Archived';

type AudienceSnapshot = 'Dynamic' | 'Static';

interface ABVariant {
  label: string;
  description: string;
  split: number;
}

interface DripStep {
  label: string;
  delay: number;
  time: string;
  purpose: string;
}

type CampaignFormValue = string | number | boolean | string[] | ABVariant[] | DripStep[];

interface StepProps {
  formData: CampaignFormData;
  onChange: (key: keyof CampaignFormData, value: CampaignFormValue) => void;
}
```
