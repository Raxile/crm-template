import { WizardStep } from '@/components/ui/wizard-form';

export const CAMPAIGN_WIZARD_STEPS: WizardStep[] = [
    {
        label: 'Basic details',
        description: 'Campaign name, type, product, and owner',
    },
    {
        label: 'Audience',
        description: 'Select segment, filters, or upload custom audience',
    },
    {
        label: 'Channel & content',
        description: 'Choose channel (SMS, Email, Push) and define message/content',
    },
    {
        label: 'A/B & Goal',
        description: 'Create variants, split audience, and test strategies',
    },
    {
        label: 'Schedule',
        description: 'Define campaign goal, KPIs, trigger type, and schedule',
    },
];