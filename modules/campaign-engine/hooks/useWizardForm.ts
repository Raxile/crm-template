'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CAMPAIGN_WIZARD_STEPS } from '../constant';
import { DUMMY_CAMPAIGNS } from '../constant/campaigns';
import type { SearchParams } from '@/types';
import type { CampaignFormData, CampaignFormValue } from '../types';

const campaignToFormData = (c: (typeof DUMMY_CAMPAIGNS)[number]): CampaignFormData => ({
  campaignName: c.campaignName,
  campaignType: c.campaignType,
  status: c.status,
  owner: c.owner,
  segment: c.segment,
});

const useWizardForm = (id?: string, query?: SearchParams) => {
  const router = useRouter();
  const copyId = typeof query?.copy === 'string' ? query.copy : undefined;

  const [formData, setFormData] = useState<CampaignFormData>(() => {
    const sourceId = id ?? copyId;
    if (!sourceId) return {};
    const campaign = DUMMY_CAMPAIGNS.find((c) => String(c.id) === sourceId);
    if (!campaign) return {};
    const data = campaignToFormData(campaign);
    return copyId ? { ...data, campaignName: `${data.campaignName} (copy)` } : data;
  });
  const [activeStep, setActiveStep] = useState<number>(0);
  const canProceed = true;

  const onChange = (key: keyof CampaignFormData, value: CampaignFormValue) =>
    setFormData((prev) => ({ ...prev, [key]: value }));

  const handleNext = () => {
    setActiveStep((prev) => Math.min(prev + 1, CAMPAIGN_WIZARD_STEPS.length - 1));
  };

  const handleBack = () => {
    setActiveStep((prev) => Math.max(prev - 1, 0));
  };

  const handleFinish = () => {
    router.push('/campaign-engine');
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
