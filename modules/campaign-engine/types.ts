// ─── Nested types ────────────────────────────────────────────────────────────

export interface DripStep {
  label: string;
  delay: number;
  time: string;
  purpose: string;
}

export interface ABVariant {
  label: string;
  description: string;
  split: number;
}

// ─── Literal unions ───────────────────────────────────────────────────────────

export type CampaignType =
  | "One-shot broadcast"
  | "Triggered / event-based"
  | "Drip sequence"
  | "A/B test"
  | "Recurring";

export type CampaignStatus = "Draft" | "Active" | "Paused" | "Archived";

export type AudienceSnapshot = "Dynamic" | "Static";

// ─── Form data ────────────────────────────────────────────────────────────────

export interface CampaignFormData {
  // Step 1 — Basics
  campaignName?: string;
  campaignType?: CampaignType;
  status?: CampaignStatus;
  owner?: string;
  kafkaEvent?: string;
  cooldown?: string;
  recurrence?: string;
  audienceRefresh?: AudienceSnapshot;
  description?: string;
  tags?: string;

  // Step 2 — Audience
  segment?: string;
  audienceSnapshot?: AudienceSnapshot;
  minDeposits?: number;
  minLtv?: number;
  vipTier?: string;
  language?: string;
  countries?: string;
  exclusions?: string[];
  holdoutGroup?: boolean;

  // Step 3 — Channels & content
  channels?: string[];
  emailProvider?: string;
  emailFrom?: string;
  emailSubject?: string;
  emailContent?: string;
  smsProvider?: string;
  smsSender?: string;
  smsBody?: string;
  pushTitle?: string;
  pushBody?: string;
  pushLink?: string;
  pushOffer?: string;
  inappFormat?: string;
  inappTrigger?: string;
  inappContent?: string;
  retargetPlatform?: string;
  retargetSync?: string;

  // Step 4 — A/B & Goal
  variants?: ABVariant[];
  significance?: string;
  autoSendWinner?: boolean;
  kpi?: string;
  goalEvent?: string;
  attributionWindow?: number;

  // Step 5 — Schedule
  sendDateTime?: string;
  timezone?: string;
  playerLocalTime?: boolean;
  quietHours?: boolean;
  expiry?: string;
  maxSends?: number;
  dripSteps?: DripStep[];
}

export type CampaignFormValue =
  | string
  | number
  | boolean
  | string[]
  | ABVariant[]
  | DripStep[];

// ─── Shared step props ────────────────────────────────────────────────────────

export interface StepProps {
  formData: CampaignFormData;
  onChange: (key: keyof CampaignFormData, value: CampaignFormValue) => void;
}
