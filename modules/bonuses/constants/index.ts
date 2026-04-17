import { WizardStep } from '../../../components/ui/wizard-form';

export const BONUS_WIZARD_STEPS: WizardStep[] = [
    {
        label: 'Bonus type',
        description: 'Select bonus type such as deposit match, free spins, cashback or manual grant',
    },
    {
        label: 'Reward configuration',
        description: 'Define bonus amount, percentage, caps, and eligible games',
    },
    {
        label: 'Wagering rules',
        description: 'Set wagering requirements, contribution weights, and max bet limits',
    },
    {
        label: 'Lifecycle & expiry',
        description: 'Configure validity period, activation triggers, and expiration conditions',
    },
];