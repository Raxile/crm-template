import { useState } from "react"
import { BONUS_WIZARD_STEPS } from "../constants";

// ─────────────────────────────────────────────────────────────────────────────
// Typed form data — one interface per wizard step
// ─────────────────────────────────────────────────────────────────────────────

/** Step 1 — Bonus type & core configuration */
export interface BonusTypeConfigData {
    bonusType?: 'WELCOME' | 'DEPOSIT' | 'FREE_SPINS' | 'CASHBACK' | 'REFERRAL' | 'RELOAD' | 'VIP';
    internalId?: string;
    displayName?: string;
    matchPercentage?: string;
    maxCap?: string;
    minDeposit?: string;
    wagering?: string;
    expiry?: string;
    trigger?: string;
    eligibleGames?: string[];
    depositNumber?: string;
    limit?: string;
    period?: string;
    spins?: string;
    denomination?: string;
    winCap?: string;
    totalCap?: string;
    games?: string;
    wageringApplies?: string;
    wageringMultiplier?: string;
    percentage?: string;
    maxCashback?: string;
    excludeBonus?: boolean;
    notify?: boolean;
    match?: string;
    cap?: string;
    days?: string[];
}

/** Step 2 — Wagering rules */
export interface WageringRulesData {
    multiplier?: number;
    appliesTo?: string;
    maxBet?: string;
    contributions?: Record<string, number>;
    highRtp?: string;
    rtpThreshold?: string;
    minWager?: string;
    deductionOrder?: string;
    forfeitureRule?: string;
    bonusFirst?: boolean;
    capWinnings?: boolean;
    maxWinningsCap?: string;
    restrictGames?: boolean;
    voidOnExcluded?: boolean;
}

/** Step 3 — Lifecycle & expiry */
export interface BonusLifecycleData {
    expiryDays?: number;
    wageringDeadline?: number;
    inactivityVoid?: number;
    clockStart?: string;
    graceHours?: number;
    logTransitions?: boolean;
    logOverrides?: boolean;
    notifyStateChange?: boolean;
    webhookEnabled?: boolean;
    snapshotEnabled?: boolean;
    snapshotInterval?: number;
    reasonNamespace?: string;
    webhookUrl?: string;
    webhookSecret?: string;
    roleVoid?: string;
    roleForfeit?: string;
    roleExtend?: string;
    roleReinstate?: string;
    requireReason?: boolean;
    dualApproval?: boolean;
    maxExtension?: number;
    notifyAwarded?: boolean;
    notifyActive?: boolean;
    notifyProgress?: boolean;
    notifyCompleted?: boolean;
    notifyExpired?: boolean;
    notifyForfeited?: boolean;
    notifyVoided?: boolean;
    channels?: string[];
    senderId?: string;
}

/** Step 4 — Abuse prevention */
export interface AbusePreventionData {
    engine?: string;
    apiKey?: string;
    threshold?: string;
    identifiers?: string[];
    confidence?: string;
    ipWindow?: string;
    action?: string;
    alertEmail?: string;
    shareSignals?: boolean;
    logComparisons?: boolean;
    gateway?: string;
    httpCode?: string;
    errorMsg?: string;
    includeRemaining?: boolean;
    notifyPlayer?: boolean;
    notifyCompliance?: boolean;
    repeatThreshold?: string;
    repeatWindow?: string;
    rtpCap?: boolean;
    overrideWeight?: string;
    excludedGames?: string;
    excludedAction?: string;
    maxClaims?: string;
    window?: string;
    globalAction?: string;
    graphEngine?: string;
    connection?: string;
    ringSize?: string;
    score?: string;
    batchInterval?: string;
}

/** Full wizard form — union of all step shapes */
export type BonusFormData =
    & BonusTypeConfigData
    & WageringRulesData
    & BonusLifecycleData
    & AbusePreventionData;

export interface UseWizardFormReturn {
    formData: BonusFormData;
    onChange: (key: keyof BonusFormData, value: BonusFormData[keyof BonusFormData]) => void;
    activeStep: number;
    handleNext: () => void;
    handleBack: () => void;
    handleFinish: () => void;
    canProceed: boolean;
    isLastStep: boolean;
}

const useWizardForm = (): UseWizardFormReturn => {
    const [formData, setFormData] = useState<BonusFormData>({});
    const [activeStep, setActiveStep] = useState<number>(0)
    const canProceed = true

    const changeFormData = (key: keyof BonusFormData, value: BonusFormData[keyof BonusFormData]) =>
        setFormData((prev) => ({ ...prev, [key]: value }));

    const handleNext = () => {
        setActiveStep((prev) => Math.min(prev + 1, BONUS_WIZARD_STEPS.length - 1));
    };

    const handleBack = () => {
        setActiveStep((prev) => Math.max(prev - 1, 0));
    };

    const handleFinish = () => {
        console.log(formData)
    }

    const isLastStep = activeStep === BONUS_WIZARD_STEPS.length - 1;

    return { formData, onChange: changeFormData, activeStep, handleNext, handleBack, canProceed, isLastStep, handleFinish };
};

export default useWizardForm;
