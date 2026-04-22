"use client";

import React from "react";
import useWizardForm from "../hooks/useWizardForm";
import PageHeader from "@/components/layout/PageHeader";
import WizardStepper, { WizardStep } from "@/components/ui/wizard-form";
import { Box, Paper } from "@mui/material";
import { TEMPLATE_WIZARD_STEPS } from "../constant";
import TemplateIdentityStep from "./steps/TemplateIdentityStep";
import TemplateContentStep from "./steps/TemplateContentStep";
import TemplateSubjectStep from "./steps/TemplateSubjectStep";

const TemplateWizard = () => {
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
    _steps: WizardStep[],
    activeStep: number,
  ): React.ReactNode => {
    switch (activeStep) {
      case 0:
        return (
          <TemplateIdentityStep formData={formData} onChange={onChange} />
        );
      case 1:
        return <TemplateContentStep formData={formData} onChange={onChange} />;
      case 2:
        return <TemplateSubjectStep formData={formData} onChange={onChange} />;
      default:
        return null;
    }
  };

  return (
    <>
      <PageHeader
        title="Template Management"
        description="Create and manage reusable message templates across channels."
      />
      <Paper elevation={1} sx={{ borderRadius: 2, overflow: "hidden" }}>
        <WizardStepper
          canProceed={canProceed}
          activeStep={activeStep}
          steps={TEMPLATE_WIZARD_STEPS}
          isLastStep={isLastStep}
          onNext={handleNext}
          onBack={handleBack}
          onFinish={handleFinish}
        >
          <Box sx={{ p: 3 }}>
            {renderStepContent(TEMPLATE_WIZARD_STEPS, activeStep)}
          </Box>
        </WizardStepper>
      </Paper>
    </>
  );
};

export default TemplateWizard;
