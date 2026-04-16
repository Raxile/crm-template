// import AccountCircleIcon from '@mui/icons-material/AccountCircle';
// import TuneIcon from '@mui/icons-material/Tune';
// import FilterAltIcon from '@mui/icons-material/FilterAlt';
// import ScheduleIcon from '@mui/icons-material/Schedule';
// import SettingsIcon from '@mui/icons-material/Settings';
import { WizardStep } from '../../../components/ui/wizard-form';

export const SEGMENTATION_WIZARD_STEPS: WizardStep[] = [
    {
        label: 'Segment identity',
        description: 'Name, owner, product vertical and purpose tag',
        // icon: <AccountCircleIcon fontSize="small" />,
    },
    {
        label: 'Segment type',
        description: 'Rule-based, dynamic real-time, or AI-based',
        // icon: <TuneIcon fontSize="small" />,
    },
    {
        label: 'Conditions',
        description: 'Build filter logic with AND / OR rules',
        // icon: <FilterAltIcon fontSize="small" />,
    },
    {
        label: 'Refresh & delivery',
        description: 'Schedule, push channel and currency filter',
        // icon: <ScheduleIcon fontSize="small" />,
    },
    {
        label: 'Options & compliance',
        description: 'RG exclusions, KYC filters, GDPR suppression',
        // icon: <SettingsIcon fontSize="small" />,
    },
];