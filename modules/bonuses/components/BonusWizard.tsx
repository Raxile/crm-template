"use client";

import WizardStepper, { WizardStep } from "@/components/ui/wizard-form";
import useWizardForm from "../hooks/useWizardForm";
import { Box, Paper } from "@mui/material";
import PageHeader from "@/components/layout/PageHeader";
import { BONUS_WIZARD_STEPS } from "../constants";
import BonusTypeConfig from "./step/BonusTypeConfig";
import WageringRulesConfig from "./step/WageringRulesConfig";
import BonusLifecycleConfig from "./step/BonusLifecycleConfig";
import AbusePreventionConfig from "./step/AbusePreventionConfig";

const BonusWizard = () => {
  const {
    formData,
    onChange,
    activeStep,
    handleBack,
    handleFinish,
    handleNext,
    canProceed,
    isLastStep,
  } = useWizardForm();

  const renderStepContent = (
    steps: WizardStep[],
    activeStep: number,
  ): React.ReactNode => {
    switch (activeStep) {
      case 0:
        return <BonusTypeConfig formData={formData} onChange={onChange} />;
      case 1:
        return <WageringRulesConfig formData={formData} onChange={onChange} />;
      case 2:
        return <BonusLifecycleConfig formData={formData} onChange={onChange} />;
      case 3:
        return (
          <AbusePreventionConfig formData={formData} onChange={onChange} />
        );
      default:
        return null;
    }
  };
  return (
    <>
      <PageHeader
        title="Bonus"
        description="Create and manage bonuses for targeted campaigns."
      />

      <Paper elevation={1} sx={{ borderRadius: 2, overflow: "hidden" }}>
        <WizardStepper
          canProceed={canProceed}
          activeStep={activeStep}
          steps={BONUS_WIZARD_STEPS}
          isLastStep={isLastStep}
          onNext={handleNext}
          onBack={handleBack}
          onFinish={handleFinish}
        >
          <Box sx={{ p: 3 }}>
            {renderStepContent(BONUS_WIZARD_STEPS, activeStep)}{" "}
          </Box>
        </WizardStepper>
      </Paper>
    </>
  );
};

export default BonusWizard;
