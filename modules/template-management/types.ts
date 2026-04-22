export type TemplateChannel =
  | "Email"
  | "SMS"
  | "Push notification"
  | "In-app message"
  | "WhatsApp";

export type TemplateCategory =
  | "Promotional"
  | "Transactional"
  | "Lifecycle"
  | "Re-engagement"
  | "Welcome";

export type ContentViewMode = "WYSIWYG" | "HTML / JSON";

export interface TemplateFormData {
  // Section 1 — Template Identity
  templateName?: string;
  templateId?: string;
  channel?: TemplateChannel;
  category?: TemplateCategory;
  description?: string;

  // Section 2 — Content Editor
  contentViewMode?: ContentViewMode;
  bodyContent?: string;

  // Section 3 — Subject / Headline
  subjectLine?: string;
  preheaderText?: string;
}

export type TemplateFormValue = string;

export interface StepProps {
  formData: TemplateFormData;
  onChange: (key: keyof TemplateFormData, value: TemplateFormValue) => void;
}
