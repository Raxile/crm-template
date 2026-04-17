import React from "react";
import { Box, Stack, Chip, Typography, Alert } from "@mui/material";
import { SegmentFormData } from "../../hooks/useWizardForm";

const SEGMENT_TYPE_OPTIONS = [
  {
    label: "Rule Based",
    value: "rule_based",
    description:
      "Static filters. Users are included based on fixed conditions (e.g. country = India).",
  },
  {
    label: "Dynamic Real Time",
    value: "real_time",
    description:
      "Auto-updates instantly based on user actions/events (e.g. last login, purchases).",
  },
  {
    label: "AI Based",
    value: "ai_based",
    description:
      "Predictive segmentation using ML (e.g. churn risk, high-value users).",
  },
];

const SegmentType = ({
  formData,
  onChange,
}: {
  formData: SegmentFormData;
  onChange: (field: keyof SegmentFormData, value: string) => void;
}) => {
  const value = formData.segmentType;
  return (
    <Box>
      <Typography sx={{ mb: 1, fontWeight: 500 }}>Segment Type</Typography>
      <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
        {SEGMENT_TYPE_OPTIONS.map((option) => {
          const isSelected = value === option.value;

          return (
            <Chip
              key={option.value}
              label={option.label}
              clickable
              onClick={() => onChange("segmentType", option.value)}
              color={isSelected ? "primary" : "default"}
              variant={isSelected ? "filled" : "outlined"}
              sx={{
                fontWeight: isSelected ? 600 : 400,
              }}
            />
          );
        })}
      </Stack>
      {/* Info Section 🔥 */}
      {value && (
        <Alert severity="info" variant="outlined" sx={{ mt: 2 }}>
          {SEGMENT_TYPE_OPTIONS.find((opt) => opt.value === value)?.description}
        </Alert>
      )}
    </Box>
  );
};

export default SegmentType;
