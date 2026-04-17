import {
  Box,
  Typography,
  Chip,
  Stack,
  Alert,
  TextField,
  MenuItem,
} from "@mui/material";
import React from "react";
import { SegmentFormData } from "../../hooks/useWizardForm";

const REFRESH_OPTIONS = ["Realtime", "Hourly", "Daily", "Manual"];

const DELIVERY_CHANNELS = [
  "CRM Campaign Engine",
  "Email",
  "SMS",
  "Push",
  "Bonus Engine",
  "VIP",
  "Fraud Review Queue",
  "Export Only",
];

const CURRENCY_OPTIONS = ["INR", "USD", "EUR", "GBP"];

const COUNTRY_OPTIONS = [
  "India",
  "United States",
  "United Kingdom",
  "Germany",
  "Canada",
  "Australia",
];

const SegmentDeliveryStep = ({
  formData,
  onChange,
}: {
  formData: SegmentFormData;
  onChange: (field: keyof SegmentFormData, value: string | number | boolean) => void;
}) => {
  const handleRefreshChange = (value: string) => {
    onChange("refreshType", value);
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
      {/* Refresh Schedule */}
      <Box sx={{ gridColumn: "1 / -1" }}>
        <Typography variant="subtitle2" sx={{ mb: 1 }}>
          Refresh Schedule
        </Typography>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
          {REFRESH_OPTIONS.map((option) => (
            <Chip
              key={option}
              label={option}
              clickable
              color={formData.refreshType === option ? "primary" : "default"}
              variant={formData.refreshType === option ? "filled" : "outlined"}
              onClick={() => handleRefreshChange(option)}
            />
          ))}
        </Stack>

        {/* Alert */}
        <Box sx={{ mt: 2 }}>
          {formData.refreshType === "Realtime" && (
            <Alert severity="warning">
              Realtime refresh may impact system performance for large datasets.
            </Alert>
          )}
          {formData.refreshType === "Daily" && (
            <Alert severity="info">
              Daily refresh is recommended for most campaign use-cases.
            </Alert>
          )}
          {formData.refreshType === "Manual" && (
            <Alert severity="info">
              Manual refresh requires explicit trigger before usage.
            </Alert>
          )}
        </Box>
      </Box>

      {/* Push to Channel */}
      <Box>
        <TextField
          select
          fullWidth
          label="Push To Channel"
          value={formData.deliveryChannel || ""}
          onChange={(e) => onChange("deliveryChannel", e.target.value)}
          size="small"
        >
          {DELIVERY_CHANNELS.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      {/* Currency Filter */}
      <Box>
        <TextField
          select
          fullWidth
          label="Currency"
          value={formData.currency || ""}
          onChange={(e) => onChange("currency", e.target.value)}
          size="small"
        >
          {CURRENCY_OPTIONS.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      {/* Country Filter */}
      <Box>
        <TextField
          select
          fullWidth
          label="Country"
          value={formData.country || ""}
          onChange={(e) => onChange("country", e.target.value)}
          size="small"
        >
          {COUNTRY_OPTIONS.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>
      </Box>
    </Box>
  );
};

export default SegmentDeliveryStep;
