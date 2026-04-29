'use client';

import { useState, useCallback } from 'react';
import { DEFAULT_POPUP_METADATA, DEFAULT_PUSH_METADATA, TEMPLATE_WIZARD_STEPS } from '../constant';
import type { TemplateFormData, TemplateFormValue, TemplateType, ValidationResult } from '../types';

const buildInitialFormData = (type: TemplateType): TemplateFormData => ({
  name: '',
  type,
  category: '',
  isActive: true,
  isPrimary: false,
  activeLocale: 'en',
  // Email
  eventType: '',
  fromEmail: '',
  fromName: '',
  subject: {},
  htmlContent: {},
  textContent: '',
  // SMS
  message: {},
  maxLength: 160,
  unicode: false,
  // Shared
  actionUrl: '',
  // Popup
  popupTitle: {},
  popupContent: {},
  popupImage: '',
  metadata: { ...DEFAULT_POPUP_METADATA },
  // Push
  pushTitle: {},
  pushBody: {},
  pushIcon: '',
  pushImage: '',
  pushMetadata: { ...DEFAULT_PUSH_METADATA },
});

const validateStep = (
  type: TemplateType,
  step: number,
  formData: TemplateFormData,
): ValidationResult => {
  const errors: Record<string, string> = {};

  if (step === 0) {
    if (!formData.name.trim()) errors.name = 'Template name is required';
    if (!formData.category) errors.category = 'Category is required';
    if (type === 'email') {
      if (!formData.eventType) errors.eventType = 'Event type is required';
      if (!formData.fromEmail.trim()) errors.fromEmail = 'Sender email is required';
      if (!formData.fromName.trim()) errors.fromName = 'Sender name is required';
    }
  }

  if (step === 1) {
    if (type === 'email') {
      if (!formData.subject['en']?.trim()) errors['subject.en'] = 'English subject is required';
      if (!formData.htmlContent['en']?.trim())
        errors['htmlContent.en'] = 'English HTML content is required';
    }
    if (type === 'sms') {
      if (!formData.message['en']?.trim()) errors['message.en'] = 'English message is required';
      if (formData.message['en'] && formData.message['en'].length > formData.maxLength)
        errors['message.en'] = `Message exceeds ${formData.maxLength} character limit`;
    }
    if (type === 'popup') {
      if (!formData.popupTitle['en']?.trim()) errors['popupTitle.en'] = 'English title is required';
      if (!formData.popupContent['en']?.trim())
        errors['popupContent.en'] = 'English content is required';
    }
    if (type === 'push') {
      if (!formData.pushTitle['en']?.trim()) errors['pushTitle.en'] = 'English title is required';
      if (!formData.pushBody['en']?.trim()) errors['pushBody.en'] = 'English body is required';
    }
  }

  if (step === 2 && type === 'popup') {
    if (formData.metadata.width < 100) errors['metadata.width'] = 'Width must be at least 100px';
    if (formData.metadata.height < 100) errors['metadata.height'] = 'Height must be at least 100px';
  }

  return { valid: Object.keys(errors).length === 0, errors };
};

const useTemplateWizard = (type: TemplateType) => {
  const [formData, setFormData] = useState<TemplateFormData>(() => buildInitialFormData(type));
  const [activeStep, setActiveStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const steps = TEMPLATE_WIZARD_STEPS[type];
  const isLastStep = activeStep === steps.length - 1;

  const onChange = useCallback((key: keyof TemplateFormData, value: TemplateFormValue) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((k) => {
        if (k === key || k.startsWith(`${String(key)}.`)) delete next[k];
      });
      return next;
    });
  }, []);

  const handleNext = () => {
    const result = validateStep(type, activeStep, formData);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setActiveStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const handleBack = () => {
    setErrors({});
    setActiveStep((prev) => Math.max(prev - 1, 0));
  };

  const handleFinish = () => {
    const result = validateStep(type, activeStep, formData);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    console.log('Submit template:', formData);
  };

  const canProceed = Object.keys(errors).length === 0;

  return {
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
  };
};

export default useTemplateWizard;
