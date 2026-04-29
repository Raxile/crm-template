'use client';

import PageHeader from '@/components/layout/PageHeader';
import WizardStepper from '@/components/ui/wizard-form';
import { Box, Paper, useMediaQuery, useTheme } from '@mui/material';
import { alpha } from '@mui/material/styles';
import React from 'react';
import useTemplateWizard from '../hooks/useTemplateWizard';
import type { TemplateType } from '../types';
import BasicInfoStep from './steps/BasicInfoStep';
import ContentStep from './steps/ContentStep';
import DesignStep from './steps/DesignStep';
import PreviewStep from './steps/PreviewStep';
import SettingsStep from './steps/SettingsStep';

const TYPE_LABELS: Record<TemplateType, string> = {
  email: 'Email',
  sms: 'SMS',
  popup: 'Popup',
  push: 'Push Notification',
};

interface TemplateWizardProps {
  type: TemplateType;
}

const TemplateWizard: React.FC<TemplateWizardProps> = ({ type }) => {
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down('lg'));

  const {
    formData,
    errors,
    activeStep,
    steps,
    isLastStep,
    canProceed,
    onChange,
    handleNext,
    handleBack,
    handleFinish,
  } = useTemplateWizard(type);

  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return <BasicInfoStep formData={formData} onChange={onChange} errors={errors} />;
      case 1:
        return <ContentStep formData={formData} onChange={onChange} errors={errors} />;
      case 2:
        if (type === 'popup')
          return <DesignStep formData={formData} onChange={onChange} errors={errors} />;
        if (type === 'sms' || type === 'push')
          return <SettingsStep formData={formData} onChange={onChange} errors={errors} />;
        return null;
      default:
        return null;
    }
  };

  return (
    <>
      <PageHeader
        title={`Create ${TYPE_LABELS[type]} Template`}
        description="Build a reusable notification template with multilingual content and live preview."
      />

      <Box
        sx={{
          px: { xs: 2, md: 3 },
          pb: 4,
          display: 'flex',
          gap: 3,
          alignItems: 'flex-start',
          flexDirection: isSmall ? 'column' : 'row',
        }}
      >
        {/* Left — Wizard form */}
        <Box sx={{ flex: '0 0 58%', maxWidth: isSmall ? '100%' : '58%', width: '100%' }}>
          <Paper
            elevation={0}
            sx={{
              border: `1px solid ${theme.palette.divider}`,
              borderRadius: 2,
              overflow: 'hidden',
            }}
          >
            <WizardStepper
              steps={steps}
              activeStep={activeStep}
              isLastStep={isLastStep}
              canProceed={canProceed}
              onNext={handleNext}
              onBack={handleBack}
              onFinish={handleFinish}
              finishLabel="Save Template"
            >
              <Box sx={{ minHeight: 320 }}>{renderStepContent()}</Box>
            </WizardStepper>
          </Paper>
        </Box>

        {/* Right — Sticky preview */}
        <Box
          sx={{
            flex: 1,
            width: '100%',
            position: isSmall ? 'relative' : 'sticky',
            top: isSmall ? 'auto' : theme.spacing(2),
          }}
        >
          <Box
            sx={{
              border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
              borderRadius: 2,
              overflow: 'hidden',
              backgroundColor: theme.palette.background.paper,
            }}
          >
            <PreviewStep formData={formData} />
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default TemplateWizard;
