# Segment Engine Module

A multi-step wizard for defining player segments — cohorts of players that can be targeted by campaigns and bonuses. Segments are the audience layer of the CRM.

---

## Business Logic

### What problem this solves

Campaigns and bonuses need to reach the right players. A segment defines **who** should receive an offer. The engine supports three evaluation strategies — static rule filters, real-time event triggers, and AI/ML predictive models — so operators can build anything from a simple country filter to a churn-prediction audience.

---

## Structure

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
        ├── SegmentCondition.tsx       # Step 3 — Conditions (type-driven)
        ├── SegmentDeliveryStep.tsx    # Step 4 — Refresh schedule, delivery channel
        └── SegmentOptionsComplianceStep.tsx  # Step 5 — Options, RG/KYC/GDPR compliance
```

---

## Step 1 — Segment Identity (`SegmentIdentity`)

Metadata that identifies and organises the segment within the CRM.

| Field             | Description                                                                                |
| ----------------- | ------------------------------------------------------------------------------------------ |
| `name`            | Human-readable segment name (e.g. "High-value UK depositors")                              |
| `owner`           | Team responsible: CRM Team, VIP Team, Fraud Risk, Payment, Marketing                       |
| `purpose`         | Business intent: Retention, Reactivation, Bonus Campaign, Fraud Review, VIP Upgrade, Other |
| `productVertical` | Product line: Casino, Poker, Sports Betting, Fintech, Payment, All                         |
| `description`     | Free-text description for internal documentation                                           |

---

## Step 2 — Segment Type (`SegmentType`)

Determines the evaluation engine used to populate the segment.

| Value        | Logic                                                                                                                                                                               |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `rule_based` | Static filters evaluated at query time. Players in or out based on fixed attribute conditions (e.g. country = UK AND deposits > 3). Fast and predictable — no real-time dependency. |
| `real_time`  | Segment auto-updates as player events arrive. Membership is driven by a metric threshold crossing a value (e.g. session_duration > 30 min). Requires an event source and cooldown.  |
| `ai_based`   | Predictive ML model assigns a score to each player. Players above the threshold score are included. Used for churn prediction, LTV estimation, and VIP propensity.                  |

---

## Step 3 — Conditions

The condition step adapts to the segment type selected in step 2.

### 3A — Rule-Based Conditions (`rule_based`)

Uses a visual condition builder with AND/OR logic. Groups can be nested up to 3 levels deep.

| Field                    | Description                                                       |
| ------------------------ | ----------------------------------------------------------------- |
| `conditions`             | JSON-serialised `ConditionGroup` tree — the full rule set         |
| `quick_rg_flag`          | Quick filter: Responsible Gambling flag status                    |
| `quick_kyc_status`       | Quick filter: KYC verification status                             |
| `quick_payment_method`   | Quick filter: Player's preferred payment method                   |
| `quick_bonus_abuse_flag` | Quick filter: Whether the player has been flagged for bonus abuse |

**Condition rule structure:**

- Each rule has a `dimension` (player attribute), an `operator` (equals, greater than, in, etc.), and a `value`
- Rules within a group are joined by `AND` or `OR`
- Groups can nest to form complex boolean logic (e.g. `(country = UK OR country = DE) AND deposits > 2`)

**Value input adapts to dimension type:**

| `valueType`   | Operator           | Renders                       |
| ------------- | ------------------ | ----------------------------- |
| `between`     | any                | Two number inputs (Min / Max) |
| `date`        | `between`          | Two date pickers              |
| `date`        | `before` / `after` | Single date picker            |
| `date`        | `within last`      | Number input (days)           |
| `number`      | any                | Single number input           |
| `select`      | any                | Dropdown                      |
| `multiselect` | any                | Chip-toggle row               |

**Available player dimensions (17 total):**

| Dimension                  | Operators                                      | Value type  |
| -------------------------- | ---------------------------------------------- | ----------- |
| Total deposits (30d)       | `>` `<` `=` `>=` `<=` `between`                | between     |
| Last login                 | `before` `after` `within last`                 | date        |
| VIP level                  | `is` `is not` `in list`                        | multiselect |
| Country / GEO              | `in` `not in`                                  | multiselect |
| Games played (count)       | `>=` `<=` `=` `>`                              | number      |
| Preferred payment          | `is` `is not`                                  | select      |
| Bonus usage                | `redeemed` `not redeemed` `abused` `wagered <` | select      |
| Fraud score                | `>` `<` `between` `crosses above`              | number      |
| KYC status                 | `is` `is not`                                  | select      |
| Wallet balance             | `>` `<` `between` `=`                          | between     |
| Withdrawals (30d)          | `>=` `<=` `=`                                  | number      |
| Session duration (avg min) | `>` `<` `between`                              | between     |
| Currency                   | `is` `in`                                      | multiselect |
| Registration date          | `before` `after` `between`                     | date        |
| Device type                | `is` `is not`                                  | select      |
| Responsible gambling flag  | `is` `is not`                                  | select      |
| Bonus abuse flag           | `is`                                           | select      |

---

### 3B — Dynamic Real-Time Conditions (`real_time`)

Event-driven segment that continuously re-evaluates membership as player events arrive.

| Field              | Description                                                                           |
| ------------------ | ------------------------------------------------------------------------------------- |
| `trigger_metric`   | Player metric being monitored (e.g. fraud score, deposit velocity, churn probability) |
| `event_source`     | Where events originate: Player event stream, Risk engine, Payment gateway             |
| `operator`         | Comparison: `crosses above`, `crosses below`, `equals`, `changes`                     |
| `threshold_value`  | Numeric value the metric is compared against                                          |
| `cooldown_minutes` | Minimum gap (minutes) before a player can re-enter the segment after exiting          |
| `entry_condition`  | Additional filter: Immediately, After N events, After sustained duration              |
| `exit_condition`   | What removes a player: Metric falls below, Manually, After cooldown                   |
| `alert_on_entry`   | Fire a notification/webhook when a player enters the segment                          |

---

### 3C — AI-Based Conditions (`ai_based`)

Selects a pre-trained ML model and configures its scoring parameters.

| Field                      | Options                 | Description                                               |
| -------------------------- | ----------------------- | --------------------------------------------------------- |
| `ai_model`                 | see below               | Which predictive model to use                             |
| `score_threshold_override` | 0–100                   | Override the model's default score threshold              |
| `lookback_window`          | `14d` `30d` `60d` `90d` | Historical data window used by the model                  |
| `min_data_points`          | number                  | Minimum player events required for a reliable prediction  |
| `exclude_new_players`      | `'true'` / `'false'`    | Exclude players with insufficient history (< 30 days)     |
| `confidence_threshold`     | 0–100                   | Minimum prediction confidence % before including a player |

**Available models:**

| Model           | Purpose                                                                |
| --------------- | ---------------------------------------------------------------------- |
| `ltv_model`     | Predicts lifetime value — targets the top 10% by 90-day LTV score      |
| `churn_model`   | Identifies players with > 70% churn probability in the next 14 days    |
| `bonus_cluster` | K-means clustering: players who deposit primarily during bonus periods |
| `vip_ascent`    | Trending up in deposits/sessions but not yet VIP — ascent candidates   |
| `dormant_pool`  | 30–90 days inactive with high prior RFM score — reactivation targets   |

---

## Step 4 — Refresh & Delivery (`SegmentDeliveryStep`)

Controls how segment membership is maintained and where it is published.

| Field             | Description                                                             |
| ----------------- | ----------------------------------------------------------------------- |
| `refreshType`     | How often membership recalculates: real-time, hourly, daily, manual     |
| `deliveryChannel` | Where the segment is pushed: Campaign Engine, Bonus Engine, Export, API |
| `currency`        | Currency context for monetary conditions in the segment rules           |
| `country`         | Default country filter applied at delivery                              |

---

## Step 5 — Options & Compliance (`SegmentOptionsComplianceStep`)

Operational flags and regulatory compliance controls applied on top of the segment.

| Field                 | Default | Description                                                               |
| --------------------- | ------- | ------------------------------------------------------------------------- |
| `dryRun`              | false   | Run the segment without writing results — used for size estimation and QA |
| `csvExport`           | false   | Enable CSV export of segment membership                                   |
| `versioning`          | false   | Snapshot segment membership on each refresh for audit and rollback        |
| `excludeSelfExcluded` | —       | Automatically remove self-excluded players from all results               |
| `excludeKyc`          | —       | Automatically remove players who have not completed KYC                   |
| `gdpr`                | —       | Apply GDPR data minimisation — strip PII from segment exports             |
