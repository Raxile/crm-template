"use client";

import WizardStepper from '@/components/ui/wizard-form'
const SegmentWizard = () => {
  return (
    <WizardStepper canProceed={true} activeStep={0} steps={[{label:"First Step",description:"this is description"},{label:"First Step 1 "}]} isLastStep={false}>SegmentWizard</WizardStepper>
  )
}

export default SegmentWizard