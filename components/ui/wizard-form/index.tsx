import React from "react";
import {
  Box,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Typography,
  Button,
  Paper,
  useTheme,
  useMediaQuery,
  StepConnector,
  stepConnectorClasses,
  LinearProgress,
} from "@mui/material";
import { styled, alpha } from "@mui/material/styles";
import { StepIconProps } from "@mui/material/StepIcon";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface WizardStep {
  label: string;
  description?: string;
  icon?: React.ReactNode;
}

export interface WizardStepperProps {
  activeStep: number;
  steps: WizardStep[];
  onStepChange?: (index: number) => void;
  onNext?: () => void;
  onBack?: () => void;
  onFinish?: () => void;
  isLastStep: boolean;
  canProceed: boolean;
  children: React.ReactNode;
  nextLabel?: string;
  backLabel?: string;
  finishLabel?: string;
  isLoading?: boolean;
  isBackButtonRequired?: boolean;
}

// ─── Styled: Connector ────────────────────────────────────────────────────────

const GradientConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 17,
  },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      backgroundImage: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
      opacity: 1,
    },
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      backgroundImage: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
      opacity: 1,
    },
  },
  [`& .${stepConnectorClasses.line}`]: {
    height: 2,
    border: 0,
    backgroundColor: theme.palette.divider,
    borderRadius: 2,
    opacity: 0.5,
    transition: "all 0.4s ease",
  },
}));

// ─── Styled: Step Icon ────────────────────────────────────────────────────────

interface StepIconRootProps {
  ownerState: { active?: boolean; completed?: boolean };
}

const StepIconRoot = styled("div")<StepIconRootProps>(
  ({ theme, ownerState }) => ({
    width: 36,
    height: 36,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "0.813rem",
    fontWeight: 700,
    transition: "all 0.3s ease",
    zIndex: 1,

    ...(ownerState.completed && {
      background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
      color: "#fff",
      boxShadow: `0 4px 14px ${alpha(theme.palette.primary.main, 0.45)}`,
    }),

    ...(ownerState.active && {
      background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.light})`,
      color: "#fff",
      boxShadow: `0 4px 20px ${alpha(theme.palette.primary.main, 0.55)}`,
      transform: "scale(1.12)",
    }),

    ...(!ownerState.active &&
      !ownerState.completed && {
        background: theme.palette.background.paper,
        color: theme.palette.text.secondary,
        border: `2px solid ${theme.palette.divider}`,
      }),
  }),
);

function CustomStepIcon(props: {
  active?: boolean;
  completed?: boolean;
  icon: React.ReactNode;
}) {
  const { active, completed, icon } = props;
  return (
    <StepIconRoot
      ownerState={{
        ...(active !== undefined && { active }),
        ...(completed !== undefined && { completed }),
      }}
    >
      {completed ? (
        <i className="ri-check-line" style={{ fontSize: "1rem" }} />
      ) : (
        icon
      )}
    </StepIconRoot>
  );
}

// ─── Styled: Vertical connector ───────────────────────────────────────────────

const VerticalConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: theme.palette.primary.main,
    },
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: theme.palette.secondary.main,
    },
  },
  [`& .${stepConnectorClasses.line}`]: {
    borderColor: theme.palette.divider,
    borderLeftWidth: 2,
    minHeight: 24,
    transition: "border-color 0.3s ease",
  },
}));

// ─── Component ────────────────────────────────────────────────────────────────

const WizardStepper: React.FC<WizardStepperProps> = ({
  activeStep,
  steps,
  onStepChange,
  onNext,
  onBack,
  onFinish,
  isLastStep,
  canProceed,
  children,
  nextLabel = "Next",
  backLabel = "Back",
  finishLabel = "Finish",
  isLoading,
  isBackButtonRequired = steps.length > 1,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const progress =
    steps.length > 1 ? (activeStep / (steps.length - 1)) * 100 : 100;

  const handleNext = () => {
    if (canProceed && onNext) onNext();
  };
  const handleBack = () => {
    if (onBack) onBack();
  };
  const handleFinish = () => {
    if (onFinish) onFinish();
  };

  const actionButtons = (
    <Box sx={{ display: "flex", gap: 1.5, alignItems: "center" }}>
      {isBackButtonRequired && (
        <Button
          disabled={isLoading || activeStep === 0}
          onClick={handleBack}
          variant="outlined"
          size={isMobile ? "small" : "medium"}
          startIcon={<i className="ri-arrow-left-line" />}
          sx={{
            borderColor: theme.palette.divider,
            color: theme.palette.text.secondary,
            "&:hover": {
              borderColor: theme.palette.primary.main,
              color: theme.palette.primary.main,
              backgroundColor: alpha(theme.palette.primary.main, 0.06),
            },
          }}
        >
          {backLabel}
        </Button>
      )}

      {!isLastStep ? (
        <Button
          variant="contained"
          onClick={handleNext}
          disabled={isLoading || !canProceed}
          size={isMobile ? "small" : "medium"}
          endIcon={<i className="ri-arrow-right-line" />}
          sx={{
            background: canProceed
              ? `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`
              : undefined,
            boxShadow: canProceed
              ? `0 4px 18px ${alpha(theme.palette.primary.main, 0.4)}`
              : undefined,
            "&:hover": {
              background: `linear-gradient(135deg, ${theme.palette.primary.light}, ${theme.palette.primary.main})`,
              boxShadow: `0 6px 24px ${alpha(theme.palette.primary.main, 0.5)}`,
            },
          }}
        >
          {nextLabel}
        </Button>
      ) : (
        <Button
          variant="contained"
          onClick={handleFinish}
          disabled={isLoading || !canProceed}
          size={isMobile ? "small" : "medium"}
          startIcon={<i className="ri-check-double-line" />}
          sx={{
            background: canProceed
              ? `linear-gradient(135deg, ${theme.palette.secondary.main}, ${theme.palette.secondary.dark})`
              : undefined,
            color: canProceed
              ? theme.palette.secondary.contrastText
              : undefined,
            boxShadow: canProceed
              ? `0 4px 18px ${alpha(theme.palette.secondary.main, 0.4)}`
              : undefined,
            "&:hover": {
              background: `linear-gradient(135deg, ${theme.palette.secondary.light}, ${theme.palette.secondary.main})`,
              boxShadow: `0 6px 24px ${alpha(theme.palette.secondary.main, 0.5)}`,
            },
          }}
        >
          {finishLabel}
        </Button>
      )}
    </Box>
  );

  return (
    <Box sx={{ width: "100%" }}>
      {isMobile ? (
        // ── Mobile: vertical layout ──────────────────────────────────────────
        <>
          {/* Progress bar */}
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              mb: 2,
              height: 3,
              borderRadius: 2,
              backgroundColor: theme.palette.divider,
              "& .MuiLinearProgress-bar": {
                background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                borderRadius: 2,
              },
            }}
          />

          <Stepper
            activeStep={activeStep}
            orientation="vertical"
            connector={<VerticalConnector />}
          >
            {steps.map((step, index) => {
              const isActive = activeStep === index;
              const isCompleted = activeStep > index;
              return (
                <Step key={step.label}>
                  <StepLabel
                    slots={{
                      stepIcon: (p) => (
                        <CustomStepIcon
                          active={p.active}
                          completed={p.completed}
                          icon={step.icon ?? index + 1}
                        />
                      ),
                    }}
                    onClick={
                      onStepChange ? () => onStepChange(index) : undefined
                    }
                    sx={{ cursor: onStepChange ? "pointer" : "default" }}
                  >
                    <Typography
                      variant="subtitle2"
                      sx={{
                        fontWeight: isActive ? 700 : 500,
                        color: isActive
                          ? theme.palette.primary.main
                          : isCompleted
                            ? theme.palette.secondary.main
                            : theme.palette.text.secondary,
                        transition: "color 0.3s ease",
                      }}
                    >
                      {step.label}
                    </Typography>
                    {step.description && (
                      <Typography
                        variant="caption"
                        sx={{
                          color: isActive
                            ? theme.palette.text.secondary
                            : theme.palette.text.disabled,
                          transition: "color 0.3s ease",
                        }}
                      >
                        {step.description}
                      </Typography>
                    )}
                  </StepLabel>

                  <StepContent
                    sx={{
                      borderLeft: `2px solid ${
                        isActive
                          ? theme.palette.primary.main
                          : theme.palette.divider
                      }`,
                      ml: "17px",
                      pl: 2,
                      transition: "border-color 0.3s ease",
                    }}
                  >
                    {isActive && (
                      <Box sx={{ py: 1.5 }}>
                        {children}
                        <Box sx={{ mt: 2 }}>{actionButtons}</Box>
                      </Box>
                    )}
                  </StepContent>
                </Step>
              );
            })}
          </Stepper>
        </>
      ) : (
        // ── Desktop: horizontal layout ───────────────────────────────────────
        <>
          {/* Progress bar */}
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              height: 3,
              borderRadius: 0,
              backgroundColor: "transparent",
              "& .MuiLinearProgress-bar": {
                background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              },
            }}
          />

          {/* Stepper header */}
          <Box
            sx={{
              pt: 3,
              pb: 1,
              px: 2,
              background: `linear-gradient(180deg, ${alpha(theme.palette.primary.main, 0.04)} 0%, transparent 100%)`,
            }}
          >
            <Stepper
              activeStep={activeStep}
              alternativeLabel
              connector={<GradientConnector />}
            >
              {steps.map((step, index) => {
                const isActive = activeStep === index;
                const isCompleted = activeStep > index;
                return (
                  <Step key={step.label}>
                    <StepLabel
                      slots={{
                        stepIcon: (p: StepIconProps) => (
                          <CustomStepIcon
                            {...(p.active !== undefined && {
                              active: p.active,
                            })}
                            {...(p.completed !== undefined && {
                              completed: p.completed,
                            })}
                            icon={step.icon ?? index + 1}
                          />
                        ),
                      }}
                      onClick={
                        onStepChange ? () => onStepChange(index) : undefined
                      }
                      sx={{ cursor: onStepChange ? "pointer" : "default" }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 0.75,
                        }}
                      >
                        {isActive && (
                          <Box
                            sx={{
                              width: 6,
                              height: 6,
                              borderRadius: "50%",
                              flexShrink: 0,
                              background: theme.palette.primary.main,
                              boxShadow: `0 0 0 0 ${alpha(theme.palette.primary.main, 0.7)}`,
                              animation: "pulse 2s infinite",
                              "@keyframes pulse": {
                                "0%": {
                                  boxShadow: `0 0 0 0 ${alpha(theme.palette.primary.main, 0.7)}`,
                                },
                                "70%": {
                                  boxShadow: `0 0 0 8px ${alpha(theme.palette.primary.main, 0)}`,
                                },
                                "100%": {
                                  boxShadow: `0 0 0 0 ${alpha(theme.palette.primary.main, 0)}`,
                                },
                              },
                            }}
                          />
                        )}
                        <Typography
                          variant="subtitle2"
                          sx={{
                            fontWeight: isActive ? 700 : 500,
                            color: isActive
                              ? theme.palette.primary.main
                              : isCompleted
                                ? theme.palette.secondary.main
                                : theme.palette.text.secondary,
                            transition: "color 0.3s ease",
                          }}
                        >
                          {step.label}
                        </Typography>
                      </Box>
                      {step.description && (
                        <Typography
                          variant="caption"
                          sx={{
                            color: isActive
                              ? theme.palette.text.secondary
                              : theme.palette.text.disabled,
                            transition: "color 0.3s ease",
                          }}
                        >
                          {step.description}
                        </Typography>
                      )}
                    </StepLabel>
                  </Step>
                );
              })}
            </Stepper>
          </Box>

          {/* Content panel */}
          <Paper
            elevation={0}
            sx={{
              mt: 2,
              overflow: "hidden",
              border: `1px solid ${alpha(theme.palette.primary.main, 0.18)}`,
              boxShadow: `0 8px 32px ${alpha(theme.palette.primary.main, 0.08)}`,
              transition: "box-shadow 0.3s ease, border-color 0.3s ease",
            }}
          >
            {/* Scrollable content */}
            <Box
              sx={{
                maxHeight: "calc(100vh - 440px)",
                height: "100%",
                overflow: "auto",
                px: 3,
                py: 2.5,
              }}
            >
              {children}
            </Box>

            {/* Footer actions */}
            <Box
              sx={{
                px: 3,
                py: 2,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderTop: `1px solid ${theme.palette.divider}`,
                background: alpha(theme.palette.background.paper, 0.6),
              }}
            >
              {actionButtons}

              {/* Step dots */}
              <Box sx={{ display: "flex", gap: 0.75, alignItems: "center" }}>
                {steps.map((_, i) => (
                  <Box
                    key={i}
                    onClick={onStepChange ? () => onStepChange(i) : undefined}
                    sx={{
                      width: i === activeStep ? 20 : 6,
                      height: 6,
                      borderRadius: 3,
                      transition: "all 0.3s ease",
                      cursor: onStepChange ? "pointer" : "default",
                      background:
                        i === activeStep
                          ? `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`
                          : i < activeStep
                            ? theme.palette.secondary.main
                            : theme.palette.divider,
                      opacity: i < activeStep ? 0.6 : 1,
                    }}
                  />
                ))}
              </Box>
            </Box>
          </Paper>
        </>
      )}
    </Box>
  );
};

export default WizardStepper;
