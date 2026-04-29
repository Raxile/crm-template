import type { WizardStep } from '@/components/ui/wizard-form';
import type {
  CampaignCategory,
  EmailEventType,
  PopupAnimation,
  PopupMetadata,
  PopupPosition,
  PushActionType,
  PushMetadata,
  PushPriority,
  TemplateType,
} from '../types';

export const TEMPLATE_TYPE = {
  EMAIL: 'email' as TemplateType,
  SMS: 'sms' as TemplateType,
  POPUP: 'popup' as TemplateType,
  PUSH: 'push' as TemplateType,
};

export const CAMPAIGN_CATEGORIES: { value: CampaignCategory; label: string }[] = [
  { value: 'first_deposit', label: 'First Deposit' },
  { value: 'bonus_code', label: 'Bonus Code' },
  { value: 'new_provider', label: 'New Provider' },
  { value: 'affiliate_specific', label: 'Affiliate Specific' },
  { value: 'winning_players', label: 'Winning Players' },
  { value: 'retention', label: 'Retention' },
  { value: 'welcome', label: 'Welcome' },
];

export const EMAIL_EVENT_TYPES: { value: EmailEventType; label: string }[] = [
  { value: 'EMAIL_VERIFICATION', label: 'Email Verification' },
  { value: 'PHONE_VERIFICATION', label: 'Phone Verification' },
  { value: 'PASSWORD_RESET', label: 'Password Reset' },
  { value: 'WELCOME_WITH_PASSWORD', label: 'Welcome with Password' },
  { value: 'WITHDRAWAL_APPROVED', label: 'Withdrawal Approved' },
  { value: 'WITHDRAWAL_PENDING', label: 'Withdrawal Pending' },
  { value: 'WITHDRAWAL_DECLINED', label: 'Withdrawal Declined' },
  { value: 'WITHDRAWAL_ADDRESS_CONFIRMATION', label: 'Withdrawal Address Confirmation' },
  { value: 'WITHDRAWAL_ADDRESS_CONFIRMATION_EXPIRED', label: 'Address Confirmation Expired' },
  { value: 'DEPOSIT_APPROVED', label: 'Deposit Approved' },
  { value: 'DEPOSIT_PENDING', label: 'Deposit Pending' },
  { value: 'DEPOSIT_DECLINED', label: 'Deposit Declined' },
  { value: 'WELCOME', label: 'Welcome' },
  { value: 'CAMPAIGN_TEMPLATE', label: 'Campaign Template' },
];

export const SUPPORTED_LOCALES = [
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
  { code: 'de', label: 'DE' },
  { code: 'es', label: 'ES' },
  { code: 'pt', label: 'PT' },
];

export const POPUP_POSITIONS: { value: PopupPosition; label: string }[] = [
  { value: 'center', label: 'Center' },
  { value: 'top', label: 'Top' },
  { value: 'bottom', label: 'Bottom' },
  { value: 'top-left', label: 'Top Left' },
  { value: 'top-right', label: 'Top Right' },
  { value: 'bottom-left', label: 'Bottom Left' },
  { value: 'bottom-right', label: 'Bottom Right' },
];

export const POPUP_ANIMATIONS: { value: PopupAnimation; label: string }[] = [
  { value: 'fadeIn', label: 'Fade In' },
  { value: 'slideIn', label: 'Slide In' },
  { value: 'zoomIn', label: 'Zoom In' },
  { value: 'bounce', label: 'Bounce' },
  { value: 'flipIn', label: 'Flip In' },
  { value: 'rotateIn', label: 'Rotate In' },
];

export const PUSH_PRIORITIES: { value: PushPriority; label: string }[] = [
  { value: 'high', label: 'High' },
  { value: 'normal', label: 'Normal' },
  { value: 'low', label: 'Low' },
];

export const PUSH_ACTION_TYPES: { value: PushActionType; label: string }[] = [
  { value: 'open_app', label: 'Open App' },
  { value: 'open_screen', label: 'Open Screen' },
];

export const FONT_FAMILIES = ['Roboto', 'Inter', 'Open Sans', 'Lato', 'Montserrat', 'Poppins'];

export const ANIMATION_EASINGS = ['ease', 'ease-in', 'ease-out', 'ease-in-out', 'linear'];

export const TEMPLATE_WIZARD_STEPS: Record<TemplateType, WizardStep[]> = {
  email: [
    { label: 'Basic Info', description: 'Name, event type, sender, and toggles' },
    { label: 'Content', description: 'Subject and HTML body per language' },
    // { label: 'Preview', description: 'Review before saving' },
  ],
  sms: [
    { label: 'Basic Info', description: 'Name, category, and toggles' },
    { label: 'Message', description: 'SMS text per language (max 160 chars)' },
    // { label: 'Settings', description: 'Unicode and character limit' },
  ],
  popup: [
    { label: 'Basic Info', description: 'Name, category, and toggles' },
    { label: 'Content', description: 'Title and body per language' },
    { label: 'Design', description: 'Colors, fonts, animation, and layout' },
  ],
  push: [
    { label: 'Basic Info', description: 'Name, category, and toggles' },
    { label: 'Content', description: 'Title and body per language' },
    { label: 'Settings', description: 'Priority, TTL, and notification options' },
  ],
};

export const DEFAULT_POPUP_METADATA: PopupMetadata = {
  backgroundColor: '#ffffff',
  textColor: '#1a1a1a',
  borderColor: '#e0e0e0',
  borderWidth: 1,
  borderRadius: 12,
  width: 400,
  height: 300,
  position: 'center',
  animation: 'fadeIn',
  animationDuration: 300,
  animationDelay: 0,
  animationEasing: 'ease-in-out',
  fontFamily: 'Roboto',
  fontWeightTitle: 600,
  fontSizeTitle: 20,
  fontWeightContent: 400,
  fontSizeContent: 14,
  textAlign: 'left',
  textTransform: 'none',
  lineHeight: 1.5,
  letterSpacing: 0,
  shadow: 2,
  opacity: 1,
  padding: 24,
  margin: 0,
  overlayColor: '#000000',
  overlayOpacity: 0.5,
  overlayBlur: 0,
  imageMaxHeight: 200,
  showCloseButton: true,
  autoClose: false,
  autoCloseDelay: 5,
};

export const DEFAULT_PUSH_METADATA: PushMetadata = {
  color: '#1976d2',
  actionType: 'open_app',
  priority: 'normal',
  ttl: 3600,
  sound: true,
  vibrate: true,
  badge: false,
  badgeCount: 1,
};
