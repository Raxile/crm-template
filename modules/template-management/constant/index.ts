import { type WizardStep } from '@/components/ui/wizard-form';

export const TEMPLATE_WIZARD_STEPS: WizardStep[] = [
  {
    label: 'Template Identity',
    description: 'Name, channel, category, and description',
  },
  {
    label: 'Content Editor',
    description: 'Write body content in WYSIWYG or HTML / JSON mode',
  },
  {
    label: 'Subject & Headline',
    description: 'Subject line, live preview, and preheader text',
  },
];
