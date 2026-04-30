'use client';

import React from 'react';
import useWizardForm from '../hooks/useWizardForm';
import PageHeader from '@/components/layout/PageHeader';
import WizardStepper, { type WizardStep } from '@/components/ui/wizard-form';
import { Box, Paper } from '@mui/material';
import { CAMPAIGN_WIZARD_STEPS } from '../constant';
import CampaignBasicsStep from './steps/CampaignBasicsStep';
import CampaignAudienceStep from './steps/CampaignAudienceStep';
import CampaignChannelsStep from './steps/CampaignChannelsStep';
import CampaignABTestStep from './steps/CampaignABTestStep';
import CampaignScheduleStep from './steps/CampaignScheduleStep';
import type { SearchParams } from '@/types';

const CampaignWizard = ({ id, query }: { id?: string; query?: SearchParams }) => {
  const {
    formData,
    onChange,
    activeStep,
    handleBack,
    handleFinish,
    handleNext,
    canProceed,
    isLastStep,
  } = useWizardForm(id, query);

  const renderStepContent = (steps: WizardStep[], activeStep: number): React.ReactNode => {
    switch (activeStep) {
      case 0:
        return <CampaignBasicsStep formData={formData} onChange={onChange} />;
      case 1:
        return <CampaignAudienceStep formData={formData} onChange={onChange} />;
      case 2:
        return <CampaignChannelsStep formData={formData} onChange={onChange} />;
      case 3:
        return <CampaignABTestStep formData={formData} onChange={onChange} />;
      case 4:
        return <CampaignScheduleStep formData={formData} onChange={onChange} />;
      default:
        return null;
    }
  };
  return (
    <>
      <PageHeader
        title={id ? 'Edit Campaign' : query?.copy ? 'Copy Campaign' : 'Create Campaign'}
        description="Create and manage targeted campaigns across channels."
      />
      <Paper elevation={1} sx={{ borderRadius: 2, overflow: 'hidden' }}>
        <WizardStepper
          canProceed={canProceed}
          activeStep={activeStep}
          steps={CAMPAIGN_WIZARD_STEPS}
          isLastStep={isLastStep}
          onNext={handleNext}
          onBack={handleBack}
          onFinish={handleFinish}
        >
          <Box sx={{ p: 3 }}>{renderStepContent(CAMPAIGN_WIZARD_STEPS, activeStep)} </Box>
        </WizardStepper>
      </Paper>
    </>
  );
};

export default CampaignWizard;
