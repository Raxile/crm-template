"use client";

import { useState } from "react";
import { CAMPAIGN_WIZARD_STEPS } from "../constant";
import {
  CampaignFormData,
  CampaignFormValue,
} from "../types";

const useWizardForm = () => {
  const [formData, setFormData] = useState<CampaignFormData>({});
  const [activeStep, setActiveStep] = useState<number>(0);
  const canProceed = true;

  const onChange = (key: keyof CampaignFormData, value: CampaignFormValue) =>
    setFormData((prev) => ({ ...prev, [key]: value }));

  const handleNext = () => {
    setActiveStep((prev) =>
      Math.min(prev + 1, CAMPAIGN_WIZARD_STEPS.length - 1),
    );
  };

  const handleBack = () => {
    setActiveStep((prev) => Math.max(prev - 1, 0));
  };

  const handleFinish = () => {
    console.log(formData);
  };

  const isLastStep = activeStep === CAMPAIGN_WIZARD_STEPS.length - 1;

  return {
    formData,
    onChange,
    activeStep,
    handleNext,
    handleBack,
    canProceed,
    isLastStep,
    handleFinish,
  };
};

export default useWizardForm;
