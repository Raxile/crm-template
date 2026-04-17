import {
  Box,
  Typography,
  Chip,
  Stack,
  TextField,
  MenuItem,
  Switch,
  FormControlLabel,
  Alert,
} from "@mui/material";
import React from "react";
import { ABVariant, StepProps } from "../../types";

const VARIANT_OPTIONS = [2, 3, 4, 5];

const SIGNIFICANCE_OPTIONS = [
  "p < 0.05 (recommended)",
  "p < 0.01 (strict)",
  "p < 0.1 (relaxed)",
];

const KPI_OPTIONS = [
  "Conversion rate",
  "Deposit amount",
  "Bonus uptake",
  "Session duration",
  "NGR",
];

const GOAL_EVENTS = [
  "Deposit made",
  "Game played",
  "Bonus claimed",
  "Withdrawal",
  "VIP upgrade",
];

const CampaignABTestStep: React.FC<StepProps> = ({ formData, onChange }) => {
  const variants: ABVariant[] = formData.variants || [];

  const handleVariantCount = (count: number) => {
    const newVariants: ABVariant[] = Array.from({ length: count }, (_, i) => ({
      label:
        i === 0
          ? "Variant A (Control)"
          : `Variant ${String.fromCharCode(65 + i)}`,
      description: "",
      split: Math.floor(100 / count),
    }));

    onChange("variants", newVariants);
  };

  const updateVariant = (
    index: number,
    key: keyof ABVariant,
    value: string | number,
  ) => {
    const updated: ABVariant[] = [...variants];
    updated[index] = {
      ...updated[index],
      [key]: value,
    } as ABVariant;
    onChange("variants", updated);
  };

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          md: "1fr 1fr",
        },
        gap: 3,
      }}
    >
      {/* Number of Variants */}
      <Box sx={{ gridColumn: "1 / -1" }}>
        <Typography variant="subtitle2" sx={{ mb: 1 }}>
          Number of Variants
        </Typography>

        <Stack direction="row" spacing={1}>
          {VARIANT_OPTIONS.map((num) => (
            <Chip
              key={num}
              label={num}
              clickable
              color={variants.length === num ? "primary" : "default"}
              variant={variants.length === num ? "filled" : "outlined"}
              onClick={() => handleVariantCount(num)}
            />
          ))}
        </Stack>
      </Box>

      {/* Variants */}
      {variants.map((variant, index) => (
        <Box key={index} sx={{ gridColumn: "1 / -1" }}>
          <Typography variant="subtitle2" sx={{ mb: 1 }}>
            {variant.label}
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "2fr 1fr",
              },
              gap: 2,
            }}
          >
            <TextField
              fullWidth
              label="Description"
              value={variant.description}
              onChange={(e) =>
                updateVariant(index, "description", e.target.value)
              }
              size="small"
            />

            <TextField
              fullWidth
              type="number"
              label="Traffic %"
              value={variant.split}
              onChange={(e) =>
                updateVariant(index, "split", Number(e.target.value))
              }
              size="small"
            />
          </Box>
        </Box>
      ))}

      {/* Significance */}
      <Box>
        <TextField
          select
          fullWidth
          label="Significance Threshold"
          value={formData.significance || ""}
          onChange={(e) => onChange("significance", e.target.value)}
          size="small"
        >
          {SIGNIFICANCE_OPTIONS.map((opt) => (
            <MenuItem key={opt} value={opt}>
              {opt}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      {/* Auto Send Winner */}
      <Box>
        <FormControlLabel
          control={
            <Switch
              checked={formData.autoSendWinner || false}
              onChange={(e) => onChange("autoSendWinner", e.target.checked)}
            />
          }
          label="Auto-send Winner"
        />
      </Box>

      {/* KPI */}
      <Box>
        <TextField
          select
          fullWidth
          label="Primary KPI"
          value={formData.kpi || ""}
          onChange={(e) => onChange("kpi", e.target.value)}
          size="small"
        >
          {KPI_OPTIONS.map((kpi) => (
            <MenuItem key={kpi} value={kpi}>
              {kpi}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      {/* Goal Event */}
      <Box>
        <TextField
          select
          fullWidth
          label="Goal Event"
          value={formData.goalEvent || ""}
          onChange={(e) => onChange("goalEvent", e.target.value)}
          size="small"
        >
          {GOAL_EVENTS.map((event) => (
            <MenuItem key={event} value={event}>
              {event}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      {/* Attribution Window */}
      <Box>
        <TextField
          fullWidth
          type="number"
          label="Attribution Window (hours)"
          value={formData.attributionWindow || ""}
          onChange={(e) =>
            onChange("attributionWindow", Number(e.target.value))
          }
          size="small"
        />

        <Alert sx={{ mt: 1 }} severity="info">
          Recommended: 1–6h for Push/SMS, 12–24h for Email.
        </Alert>
      </Box>

      {/* Validation Hint */}
      {variants.length > 0 && (
        <Box sx={{ gridColumn: "1 / -1" }}>
          <Alert severity="warning">
            Ensure total traffic split = 100% (excluding hold-out if used).
          </Alert>
        </Box>
      )}
    </Box>
  );
};

export default CampaignABTestStep;
