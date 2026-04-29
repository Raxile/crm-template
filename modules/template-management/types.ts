export type TemplateType = 'email' | 'sms' | 'popup' | 'push';

export type CampaignCategory =
  | 'first_deposit'
  | 'bonus_code'
  | 'new_provider'
  | 'affiliate_specific'
  | 'winning_players'
  | 'retention'
  | 'welcome';

export type EmailEventType =
  | 'EMAIL_VERIFICATION'
  | 'PHONE_VERIFICATION'
  | 'PASSWORD_RESET'
  | 'WELCOME_WITH_PASSWORD'
  | 'WITHDRAWAL_APPROVED'
  | 'WITHDRAWAL_PENDING'
  | 'WITHDRAWAL_DECLINED'
  | 'WITHDRAWAL_ADDRESS_CONFIRMATION'
  | 'WITHDRAWAL_ADDRESS_CONFIRMATION_EXPIRED'
  | 'DEPOSIT_APPROVED'
  | 'DEPOSIT_PENDING'
  | 'DEPOSIT_DECLINED'
  | 'WELCOME'
  | 'CAMPAIGN_TEMPLATE';

export type PopupPosition =
  | 'center'
  | 'top'
  | 'bottom'
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right';

export type PopupAnimation = 'fadeIn' | 'slideIn' | 'zoomIn' | 'bounce' | 'flipIn' | 'rotateIn';

export type PushPriority = 'normal' | 'high' | 'low';
export type PushActionType = 'open_app' | 'open_screen';

export interface LocalizedContent {
  [locale: string]: string;
}

export interface PopupMetadata {
  backgroundColor: string;
  textColor: string;
  borderColor: string;
  borderWidth: number;
  borderRadius: number;
  width: number;
  height: number;
  position: PopupPosition;
  animation: PopupAnimation;
  animationDuration: number;
  animationDelay: number;
  animationEasing: string;
  fontFamily: string;
  fontWeightTitle: number;
  fontSizeTitle: number;
  fontWeightContent: number;
  fontSizeContent: number;
  textAlign: string;
  textTransform: string;
  lineHeight: number;
  letterSpacing: number;
  shadow: number;
  opacity: number;
  padding: number;
  margin: number;
  overlayColor: string;
  overlayOpacity: number;
  overlayBlur: number;
  imageMaxHeight: number;
  showCloseButton: boolean;
  autoClose: boolean;
  autoCloseDelay: number;
}

export interface PushMetadata {
  color: string;
  actionType: PushActionType;
  priority: PushPriority;
  ttl: number;
  sound: boolean;
  vibrate: boolean;
  badge: boolean;
  badgeCount: number;
  clickAction?: string;
}

export interface EmailTemplate {
  id?: number;
  name: string;
  type: 'email';
  category: CampaignCategory;
  isActive: boolean;
  isPrimary: boolean;
  createdAt?: string;
  variables?: string[];
  eventType: EmailEventType;
  fromEmail: string;
  fromName: string;
  subject: LocalizedContent;
  htmlContent: LocalizedContent;
  textContent?: string;
}

export interface SmsTemplate {
  id?: number;
  name: string;
  type: 'sms';
  category: CampaignCategory;
  isActive: boolean;
  isPrimary: boolean;
  createdAt?: string;
  variables?: string[];
  message: LocalizedContent;
  maxLength?: number;
  unicode?: boolean;
}

export interface PopupTemplate {
  id?: number;
  name: string;
  type: 'popup';
  category: CampaignCategory;
  isActive: boolean;
  isPrimary: boolean;
  createdAt?: string;
  variables?: string[];
  title: LocalizedContent;
  content: LocalizedContent;
  image?: string;
  actionUrl?: string;
  metadata: PopupMetadata;
}

export interface PushTemplate {
  id?: number;
  name: string;
  type: 'push';
  category: CampaignCategory;
  isActive: boolean;
  isPrimary: boolean;
  createdAt?: string;
  variables?: string[];
  title: LocalizedContent;
  body: LocalizedContent;
  icon?: string;
  image?: string;
  actionUrl?: string;
  metadata: PushMetadata;
}

export type Template = EmailTemplate | SmsTemplate | PopupTemplate | PushTemplate;

export interface TemplateFormData {
  name: string;
  type: TemplateType;
  category: CampaignCategory | '';
  isActive: boolean;
  isPrimary: boolean;
  activeLocale: string;
  // Email
  eventType: EmailEventType | '';
  fromEmail: string;
  fromName: string;
  subject: LocalizedContent;
  htmlContent: LocalizedContent;
  textContent: string;
  // SMS
  message: LocalizedContent;
  maxLength: number;
  unicode: boolean;
  // Shared
  actionUrl: string;
  // Popup
  popupTitle: LocalizedContent;
  popupContent: LocalizedContent;
  popupImage: string;
  metadata: PopupMetadata;
  // Push
  pushTitle: LocalizedContent;
  pushBody: LocalizedContent;
  pushIcon: string;
  pushImage: string;
  pushMetadata: PushMetadata;
}

export type TemplateFormValue =
  | string
  | boolean
  | number
  | LocalizedContent
  | PopupMetadata
  | PushMetadata;

export interface StepProps {
  formData: TemplateFormData;
  onChange: (key: keyof TemplateFormData, value: TemplateFormValue) => void;
  errors: Record<string, string>;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}
