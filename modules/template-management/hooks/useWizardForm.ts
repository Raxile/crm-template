"use client";

import { useState } from "react";
import { TEMPLATE_WIZARD_STEPS } from "../constant";
import { TemplateFormData, TemplateFormValue } from "../types";

const useWizardForm = () => {
  const [formData, setFormData] = useState<TemplateFormData>({});
  const [activeStep, setActiveStep] = useState<number>(0);
  const canProceed = true;

  const onChange = (key: keyof TemplateFormData, value: TemplateFormValue) =>
    setFormData((prev) => ({ ...prev, [key]: value }));

  const handleNext = () => {
    setActiveStep((prev) =>
      Math.min(prev + 1, TEMPLATE_WIZARD_STEPS.length - 1),
    );
  };

  const handleBack = () => {
    setActiveStep((prev) => Math.max(prev - 1, 0));
  };

  const handleFinish = () => {
    console.log(formData);
  };

  const isLastStep = activeStep === TEMPLATE_WIZARD_STEPS.length - 1;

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
