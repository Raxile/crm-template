import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { SEGMENTATION_WIZARD_STEPS } from '../constant';
import { DUMMY_SEGMENTS } from '../constant/segments';
import type { SearchParams } from '@/types';
import type { Segment, SegmentFormData, SnackbarState, UseWizardFormReturn } from '../types';

export type { SegmentFormData } from '../types';

const segmentToFormData = (segment: Segment): SegmentFormData => ({
  name: segment.name,
  owner: segment.owner,
  productVertical: segment.productVertical,
  segmentType: segment.segmentType,
  refreshType: segment.refreshType,
});

const useWizardForm = (id?: string, query?: SearchParams): UseWizardFormReturn => {
  const router = useRouter();
  const copyId = typeof query?.copy === 'string' ? query.copy : undefined;

  const [formData, setFormData] = useState<SegmentFormData>({});
  const [activeStep, setActiveStep] = useState<number>(0);
  const [snackbar, setSnackbar] = useState<SnackbarState>({
    open: false,
    message: '',
    severity: 'success',
  });
  const canProceed = true;

  const closeSnackbar = () => setSnackbar((prev) => ({ ...prev, open: false }));

  const changeFormData = (key: keyof SegmentFormData, value: string | number | boolean) =>
    setFormData((prev) => ({ ...prev, [key]: value }));

  const handleNext = () => {
    setActiveStep((prev) => Math.min(prev + 1, SEGMENTATION_WIZARD_STEPS.length - 1));
  };

  const handleBack = () => {
    setActiveStep((prev) => Math.max(prev - 1, 0));
  };

  useEffect(() => {
    const sourceId = id ?? copyId;
    if (!sourceId) return;

    Promise.resolve(DUMMY_SEGMENTS.find((s) => s.id === sourceId)).then((segment) => {
      if (!segment) return;
      const data = segmentToFormData(segment);
      setFormData(copyId ? { ...data, name: `${data?.name} (copy)` } : data);
    });
  }, [id, copyId]);

  const handleFinish = () => {
    // TODO: replace with real API call
    setSnackbar({ open: true, message: 'Segment saved successfully.', severity: 'success' });
    setTimeout(() => router.push('/segment-engine'), 1500);
  };

  const isLastStep = activeStep === SEGMENTATION_WIZARD_STEPS.length - 1;

  return {
    formData,
    onChange: changeFormData,
    activeStep,
    handleNext,
    handleBack,
    canProceed,
    isLastStep,
    handleFinish,
    snackbar,
    closeSnackbar,
  };
};

export default useWizardForm;
