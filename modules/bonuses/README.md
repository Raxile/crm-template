# Bonuses Module

A multi-step wizard for creating and configuring player bonuses. Covers bonus type selection, wagering rule enforcement, full lifecycle state management, and abuse prevention.

---

## Business Logic

### What problem this solves

Operators need to create promotional bonuses that are commercially viable and compliant. A bonus must define:

1. **What** is given and to whom
2. **Rules** a player must follow to unlock/withdraw bonus value
3. **Lifecycle** — how the bonus transitions through states over time
4. **Guardrails** — preventing fraudulent or exploitative claims

---

## Step 1 — Bonus Type & Configuration (`BonusTypeConfig`)

Selects the bonus category and reveals type-specific configuration fields.

### Supported Bonus Types

| Type         | Logic                                                                                                                                                      |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `WELCOME`    | One-time deposit match for new players. Triggered on first deposit (or first per calendar year). Caps apply to both deposit and bonus amount.              |
| `DEPOSIT`    | Recurring deposit match. Tied to a specific deposit number (e.g. 2nd deposit). Can be limited per player per calendar period (month / week / rolling 30d). |
| `FREE_SPINS` | Awards a fixed number of spins at a set denomination. Win cap per spin and total win cap limit max payout. Wagering on winnings is optional.               |
| `CASHBACK`   | Returns a percentage of net losses. Calculated daily, weekly, or monthly. Can exclude bonus-funded activity. Optionally notifies player before payout.     |
| `REFERRAL`   | Granted on successful referral claim. No type-specific config fields — uses global fields only.                                                            |
| `RELOAD`     | Periodic deposit match available on specific days of the week. Match % and cap defined per offer.                                                          |
| `VIP`        | Milestone bonus. No type-specific config fields — awarded via VIP management.                                                                              |

### Global Fields (all types)

| Field         | Type   | Description                          |
| ------------- | ------ | ------------------------------------ |
| `bonusType`   | enum   | Which bonus type to configure        |
| `internalId`  | string | Operator reference ID for tracking   |
| `displayName` | string | Player-facing name shown in UI/comms |

### Welcome / Deposit Shared Fields

| Field             | Description                                             |
| ----------------- | ------------------------------------------------------- |
| `matchPercentage` | % of deposit matched as bonus (e.g. 100 = 100% match)   |
| `maxCap`          | Maximum bonus amount awarded regardless of deposit size |
| `minDeposit`      | Minimum deposit required to qualify                     |
| `wagering`        | Wagering multiplier (e.g. 35 = 35× bonus amount)        |
| `expiry`          | Days before bonus expires                               |
| `trigger`         | `first_deposit` or `yearly` — when the bonus activates  |
| `eligibleGames`   | Chips: game categories that count toward wagering       |

### Deposit-Only Fields

| Field           | Description                                                 |
| --------------- | ----------------------------------------------------------- |
| `depositNumber` | Which deposit number triggers this bonus (e.g. 2nd deposit) |
| `limit`         | Max times a single player can claim this bonus              |
| `period`        | Calendar period for the limit: `month`, `week`, `rolling`   |

### Free Spins Fields

| Field                | Description                                                      |
| -------------------- | ---------------------------------------------------------------- |
| `spins`              | Number of free spins awarded                                     |
| `denomination`       | Stake value per spin (£)                                         |
| `winCap`             | Max win per individual spin                                      |
| `totalCap`           | Max total win across all spins                                   |
| `games`              | Eligible game IDs (free text, comma-separated)                   |
| `wageringApplies`    | Whether winnings from spins carry a wagering requirement         |
| `wageringMultiplier` | Multiplier applied to spin winnings (if `wageringApplies = yes`) |

### Cashback Fields

| Field          | Description                                         |
| -------------- | --------------------------------------------------- |
| `percentage`   | % of net losses returned                            |
| `maxCashback`  | Ceiling on cashback payout per period               |
| `period`       | Calculation period: `daily`, `weekly`, `monthly`    |
| `excludeBonus` | Exclude bonus-funded bets from the loss calculation |
| `notify`       | Notify player via comms channel before payout       |

### Reload Fields

| Field   | Description                                   |
| ------- | --------------------------------------------- |
| `match` | Match % for reload deposit                    |
| `cap`   | Maximum bonus cap (£)                         |
| `days`  | Days of week offer is active (chips: Mon–Sun) |

---

## Step 2 — Wagering Rules (`WageringRulesConfig`)

Defines the conditions a player must satisfy before bonus funds become withdrawable.

### Wagering Multiplier

| Field        | Description                                                                                        |
| ------------ | -------------------------------------------------------------------------------------------------- |
| `multiplier` | Wagering requirement (e.g. 35 = player must wager 35× the bonus amount)                            |
| `appliesTo`  | What the multiplier is applied to: `bonus` only, `bonus + deposit`, or `winnings` only             |
| `maxBet`     | Maximum bet allowed per placement while a bonus is active — bets over this limit forfeit the bonus |

### Game Contribution Weights

| Field           | Description                                                                        |
| --------------- | ---------------------------------------------------------------------------------- |
| `contributions` | Map of game category → contribution % (e.g. `{ slots: 100, live: 20, table: 10 }`) |
| `highRtp`       | Override contribution % for games with RTP > threshold                             |
| `rtpThreshold`  | RTP % above which the high-RTP override applies                                    |
| `minWager`      | Minimum wager per session that counts toward progress                              |

Contribution weights determine how much each bet counts toward clearing the wagering requirement. A slot bet at 100% contribution clears the full bet value; a table game at 10% clears only 10%.

### Wallet Deduction Logic

| Field            | Description                                                                                                                          |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `deductionOrder` | Whether bonus wallet or real-money wallet is drawn from first                                                                        |
| `forfeitureRule` | What happens if player withdraws before clearing wagering: forfeit bonus only, forfeit bonus + winnings, or allow partial withdrawal |

### Advanced Controls

| Field            | Description                                                                          |
| ---------------- | ------------------------------------------------------------------------------------ |
| `bonusFirst`     | Activate bonus wallet before real-money wallet when placing bets                     |
| `capWinnings`    | Apply an absolute ceiling on withdrawable winnings generated during the bonus period |
| `maxWinningsCap` | The ceiling value (£) when `capWinnings` is enabled                                  |
| `restrictGames`  | Lock the player to only eligible game categories while the bonus is active           |
| `voidOnExcluded` | Auto-void the bonus if the player bets on an excluded game                           |

---

## Step 3 — Lifecycle & Expiry (`BonusLifecycleConfig`)

Configures the bonus state machine, timing, audit trail, operator permissions, and player notifications.

### State Machine

```
CREATED → AWARDED → ACTIVE (wagering in progress) → COMPLETED
                 ↘ EXPIRED
                 ↘ FORFEITED
                 ↘ VOIDED
```

### Timing

| Field              | Description                                                                                             |
| ------------------ | ------------------------------------------------------------------------------------------------------- |
| `expiryDays`       | Days from AWARDED before auto-transition to EXPIRED if unused                                           |
| `wageringDeadline` | Days to complete wagering once ACTIVE                                                                   |
| `inactivityVoid`   | Days of inactivity before bonus is auto-voided                                                          |
| `clockStart`       | When the expiry clock starts: `awarded`, `bet` (first bet placed), or `login` (first login after award) |
| `graceHours`       | Grace period (hours) after expiry before hard transition                                                |

### Audit Logging

| Field               | Default | Description                                                |
| ------------------- | ------- | ---------------------------------------------------------- |
| `logTransitions`    | true    | Log every state transition to the audit trail              |
| `logOverrides`      | true    | Log every operator manual override                         |
| `notifyStateChange` | true    | Send player notification on each state change              |
| `webhookEnabled`    | false   | Push lifecycle events to an external webhook               |
| `snapshotEnabled`   | false   | Periodically snapshot wagering progress                    |
| `snapshotInterval`  | —       | How often to snapshot (hours)                              |
| `reasonNamespace`   | —       | Namespace prefix for reason codes (e.g. `BONUS_LIFECYCLE`) |
| `webhookUrl`        | —       | Endpoint to receive lifecycle events                       |
| `webhookSecret`     | —       | Signing secret for webhook payloads                        |

### Manual Override Permissions

| Field           | Description                                                         |
| --------------- | ------------------------------------------------------------------- |
| `roleVoid`      | Minimum operator role allowed to VOID a bonus                       |
| `roleForfeit`   | Minimum role to FORFEIT                                             |
| `roleExtend`    | Minimum role to extend expiry                                       |
| `roleReinstate` | Minimum role to reinstate a voided bonus (Senior Operator or above) |
| `requireReason` | Force operators to provide a reason code on all overrides           |
| `dualApproval`  | Require a second operator to approve VOID actions                   |
| `maxExtension`  | Maximum number of days an expiry can be extended                    |

### Player Notifications

| Field             | Default | When sent                                                        |
| ----------------- | ------- | ---------------------------------------------------------------- |
| `notifyAwarded`   | true    | Bonus awarded to player                                          |
| `notifyActive`    | false   | Bonus becomes ACTIVE (wagering starts)                           |
| `notifyProgress`  | false   | Wagering progress milestones                                     |
| `notifyCompleted` | true    | Wagering completed, funds unlocked                               |
| `notifyExpired`   | true    | Bonus expired unused                                             |
| `notifyForfeited` | true    | Bonus forfeited                                                  |
| `notifyVoided`    | false   | Bonus voided by operator                                         |
| `channels`        | —       | Delivery channels: Email, SMS, Push Notification, In-App Message |
| `senderId`        | —       | Sender ID / from address for notifications                       |

---

## Step 4 — Abuse Prevention (`AbusePreventionConfig`)

Configures detection and response rules for four fraud vectors.

### 1. Multi-Account Bonus Farming (HIGH RISK)

Detects players running multiple accounts to claim the same bonus repeatedly.

| Field            | Description                                                                                                             |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `engine`         | Detection engine: `fp` (FingerprintJS Pro), `internal` (heuristics), or `both`                                          |
| `apiKey`         | FingerprintJS Pro API key                                                                                               |
| `threshold`      | Number of shared identifiers that triggers a match                                                                      |
| `identifiers`    | Which signals to track: IP Address, Device Fingerprint, Email Domain, Phone Number, Payment Method, Browser Fingerprint |
| `confidence`     | Minimum confidence score (%) before flagging                                                                            |
| `ipWindow`       | Rolling window (hours) for IP clustering analysis                                                                       |
| `action`         | Response: `flag`, `suspend_bonus`, `notify` (suspend + notify compliance), `block` (void + block account)               |
| `alertEmail`     | Compliance team email for fraud alerts                                                                                  |
| `shareSignals`   | Reuse detection signals across all bonus types                                                                          |
| `logComparisons` | Log every identifier comparison for audit                                                                               |

### 2. Withdrawal Before Wagering (MEDIUM RISK)

Enforces the wagering gate at the withdrawal API layer.

| Field              | Description                                                                           |
| ------------------ | ------------------------------------------------------------------------------------- |
| `gateway`          | Enforcement mode: `block` at API, `warn` player, `forfeit` bonus, or `block + notify` |
| `httpCode`         | HTTP error code returned to withdrawal API callers                                    |
| `errorMsg`         | Human-readable error message shown to player                                          |
| `includeRemaining` | Include remaining wagering amount in the error response                               |
| `notifyPlayer`     | Send email to player explaining the block                                             |
| `notifyCompliance` | Alert compliance on repeated withdrawal attempts                                      |
| `repeatThreshold`  | Number of attempts before compliance alert fires                                      |
| `repeatWindow`     | Time window (hours) for counting repeated attempts                                    |

### 3. Low-Margin Game Exploitation (MEDIUM RISK)

Prevents players from using high-RTP games to clear wagering with minimal expected loss.

| Field            | Description                                                                           |
| ---------------- | ------------------------------------------------------------------------------------- |
| `rtpCap`         | Enable RTP cap enforcement                                                            |
| `rtpThreshold`   | RTP % above which reduced contribution applies                                        |
| `overrideWeight` | Contribution weight (%) applied to high-RTP games                                     |
| `excludedGames`  | Specific game IDs excluded entirely (comma-separated)                                 |
| `excludedAction` | Action when excluded game is played: `silent` (reduce to 0%), `warn`, or `void` bonus |

### 4. Velocity Abuse (MEDIUM RISK)

Limits how frequently a player can claim bonuses within a rolling window.

| Field          | Description                                                 |
| -------------- | ----------------------------------------------------------- |
| `maxClaims`    | Maximum bonus claims allowed                                |
| `window`       | Rolling window in days                                      |
| `globalAction` | Default action: `block_notify`, `flag`, `forfeit`, `silent` |

Per-bonus-type overrides allow different limits per bonus category (e.g. Free Spins can be claimed more often than Welcome).

### 5. Coordinated Ring Abuse (HIGH RISK)

Detects networks of coordinated accounts exploiting referral chains via graph analysis.

| Field           | Description                                                                |
| --------------- | -------------------------------------------------------------------------- |
| `graphEngine`   | Graph DB: `internal`, `neo4j`, `neptune` (AWS), `cosmos` (Azure)           |
| `connection`    | Graph DB connection string                                                 |
| `ringSize`      | Minimum connected node count to classify as a ring                         |
| `score`         | Topology score threshold for ring classification                           |
| `trigger`       | When to run analysis: `referral` claim, `all` claims, `batch`, or `manual` |
| `batchInterval` | Interval (hours) for scheduled batch analysis                              |
