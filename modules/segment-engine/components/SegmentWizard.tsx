'use client';

import WizardStepper, { type WizardStep } from '@/components/ui/wizard-form';
import { SEGMENTATION_WIZARD_STEPS } from '../constant';
import useWizardForm from '../hooks/useWizardForm';
import { Alert, Box, Paper, Snackbar } from '@mui/material';
import PageHeader from '@/components/layout/PageHeader';
import SegmentIdentity from './steps/SegmentIdentity';
import SegmentType from './steps/SegmentType';
import SegmentCondition from './steps/SegmentCondition';
import SegmentDeliveryStep from './steps/SegmentDeliveryStep';
import SegmentOptionsComplianceStep from './steps/SegmentOptionsComplianceStep';
import type { SearchParams } from '@/types';

const SegmentWizard = ({ id, query }: { id?: string; query?: SearchParams }) => {
  const {
    formData,
    onChange,
    activeStep,
    handleBack,
    handleFinish,
    handleNext,
    canProceed,
    isLastStep,
    snackbar,
    closeSnackbar,
  } = useWizardForm(id, query);
  const renderStepContent = (steps: WizardStep[], activeStep: number): React.ReactNode => {
    switch (activeStep) {
      case 0:
        return <SegmentIdentity formData={formData} onChange={onChange} />;
      case 1:
        return <SegmentType formData={formData} onChange={onChange} />;

      case 2:
        return <SegmentCondition formData={formData} onChange={onChange} />;

      case 3:
        return <SegmentDeliveryStep formData={formData} onChange={onChange} />;

      case 4:
        return <SegmentOptionsComplianceStep formData={formData} onChange={onChange} />;
      default:
        return null;
    }
  };
  return (
    <>
      <PageHeader
        title="Segment Engine"
        description="Create and manage user segments for targeted campaigns."
      />
      <Paper elevation={1} sx={{ borderRadius: 2, overflow: 'hidden' }}>
        <WizardStepper
          canProceed={canProceed}
          activeStep={activeStep}
          steps={SEGMENTATION_WIZARD_STEPS}
          isLastStep={isLastStep}
          onNext={handleNext}
          onBack={handleBack}
          onFinish={handleFinish}
        >
          <Box sx={{ p: 3 }}>{renderStepContent(SEGMENTATION_WIZARD_STEPS, activeStep)} </Box>
        </WizardStepper>
      </Paper>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={closeSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={closeSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default SegmentWizard;
