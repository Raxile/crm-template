import { useState } from "react";
import { SEGMENTATION_WIZARD_STEPS } from "../constant";

// ─────────────────────────────────────────────────────────────────────────────
// Typed form data — one field per wizard step input
// ─────────────────────────────────────────────────────────────────────────────

/** Step 1 — Segment identity */
export interface SegmentIdentityData {
    name?: string;
    owner?: string;
    purpose?: string;
    productVertical?: string;
    description?: string;
}

/** Step 2 — Segment type */
export interface SegmentTypeData {
    segmentType?: 'rule_based' | 'real_time' | 'ai_based';
}

/** Step 3A — Rule-based conditions */
export interface RuleBasedConditionData {
    /** JSON-serialised ConditionGroup */
    conditions?: string;
    quick_rg_flag?: string;
    quick_kyc_status?: string;
    quick_payment_method?: string;
    quick_bonus_abuse_flag?: string;
}

/** Step 3B — Dynamic real-time conditions */
export interface DynamicConditionData {
    trigger_metric?: string;
    event_source?: string;
    operator?: string;
    threshold_value?: number;
    cooldown_minutes?: number;
    entry_condition?: string;
    exit_condition?: string;
    /** Stored as 'true' | 'false' string */
    alert_on_entry?: string;
}

/** Step 3C — AI-based conditions */
export interface AiConditionData {
    ai_model?: 'ltv_model' | 'churn_model' | 'bonus_cluster' | 'vip_ascent' | 'dormant_pool';
    score_threshold_override?: number;
    lookback_window?: '14d' | '30d' | '60d' | '90d';
    min_data_points?: number;
    /** Stored as 'true' | 'false' string */
    exclude_new_players?: string;
    confidence_threshold?: number;
}

/** Step 4 — Refresh & delivery */
export interface SegmentDeliveryData {
    refreshType?: string;
    deliveryChannel?: string;
    currency?: string;
    country?: string;
}

/** Step 5 — Options & compliance */
export interface SegmentOptionsData {
    dryRun?: boolean;
    csvExport?: boolean;
    versioning?: boolean;
    excludeSelfExcluded?: boolean;
    excludeKyc?: boolean;
    gdpr?: boolean;
}

/** Full wizard form — union of all step shapes */
export type SegmentFormData =
    & SegmentIdentityData
    & SegmentTypeData
    & RuleBasedConditionData
    & DynamicConditionData
    & AiConditionData
    & SegmentDeliveryData
    & SegmentOptionsData;

/** @deprecated Use SegmentFormData */
export type WizardFormData = SegmentFormData;

export interface UseWizardFormReturn {
    formData: SegmentFormData;
    onChange: (key: keyof SegmentFormData, value: string | number | boolean) => void;
    activeStep: number;
    handleNext: () => void;
    handleBack: () => void;
    handleFinish: () => void;
    canProceed: boolean;
    isLastStep: boolean;
}


const useWizardForm = (): UseWizardFormReturn => {
    const [formData, setFormData] = useState<SegmentFormData>({});
    const [activeStep, setActiveStep] = useState<number>(0)
    const canProceed = true


    const changeFormData = (key: keyof SegmentFormData, value: string | number | boolean) =>
        setFormData((prev) => ({ ...prev, [key]: value }));

    const handleNext = () => {
        setActiveStep((prev) => Math.min(prev + 1, SEGMENTATION_WIZARD_STEPS.length - 1));
    };

    const handleBack = () => {
        setActiveStep((prev) => Math.max(prev - 1, 0));
    };

    const handleFinish = () => {
        console.log(formData)
    }

    const isLastStep = activeStep === SEGMENTATION_WIZARD_STEPS.length - 1;

    return { formData, onChange: changeFormData, activeStep, handleNext, handleBack, canProceed, isLastStep, handleFinish };
};

export default useWizardForm;
