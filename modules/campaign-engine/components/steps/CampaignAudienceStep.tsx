import {
  Box,
  Typography,
  Chip,
  Stack,
  TextField,
  MenuItem,
  Alert,
  Switch,
  FormControlLabel,
} from "@mui/material";
import React from "react";
import { StepProps } from "../../types";

const SEGMENT_OPTIONS = [
  "All active players",
  "New depositors last 7d",
  "High-value (LTV > $500)",
  "Churned inactive 30d",
  "VIP tier 3+",
  "Mobile-only players",
];

const SNAPSHOT_OPTIONS = ["Dynamic", "Static"];

const VIP_OPTIONS = ["Any", "Bronze", "Silver", "Gold", "Platinum"];

const LANGUAGE_OPTIONS = [
  "All",
  "English",
  "German",
  "French",
  "Spanish",
  "Portuguese",
];

const EXCLUSION_OPTIONS = [
  "Self-excluded",
  "VIP managed",
  "Recent campaign recipients",
  "High-risk players",
];

const CampaignAudienceStep: React.FC<StepProps> = ({ formData, onChange }) => {
  const toggleExclusion = (value: string) => {
    const current = formData.exclusions || [];
    if (current.includes(value)) {
      onChange(
        "exclusions",
        current.filter((v) => v !== value),
      );
    } else {
      onChange("exclusions", [...current, value]);
    }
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
      {/* Segment */}
      <Box sx={{ gridColumn: "1 / -1" }}>
        <Typography variant="subtitle2" sx={{ mb: 1 }}>
          Segment
        </Typography>

        <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
          {SEGMENT_OPTIONS.map((seg) => (
            <Chip
              key={seg}
              label={seg}
              clickable
              color={formData.segment === seg ? "primary" : "default"}
              variant={formData.segment === seg ? "filled" : "outlined"}
              onClick={() => onChange("segment", seg)}
            />
          ))}
        </Stack>
      </Box>

      {/* Audience Snapshot */}
      <Box>
        <TextField
          select
          fullWidth
          label="Audience Snapshot"
          value={formData.audienceSnapshot || "Dynamic"}
          onChange={(e) => onChange("audienceSnapshot", e.target.value)}
          size="small"
        >
          {SNAPSHOT_OPTIONS.map((opt) => (
            <MenuItem key={opt} value={opt}>
              {opt}
            </MenuItem>
          ))}
        </TextField>

        {formData.audienceSnapshot === "Static" && (
          <Alert sx={{ mt: 1 }} severity="info">
            Static audience will not update at send time.
          </Alert>
        )}
      </Box>

      {/* Min Deposits */}
      <Box>
        <TextField
          fullWidth
          type="number"
          label="Min. Deposits"
          value={formData.minDeposits || ""}
          onChange={(e) => onChange("minDeposits", Number(e.target.value))}
          size="small"
        />
      </Box>

      {/* Min LTV */}
      <Box>
        <TextField
          fullWidth
          type="number"
          label="Min. LTV (USD)"
          value={formData.minLtv || ""}
          onChange={(e) => onChange("minLtv", Number(e.target.value))}
          size="small"
        />
      </Box>

      {/* VIP Tier */}
      <Box>
        <TextField
          select
          fullWidth
          label="Min VIP Tier"
          value={formData.vipTier || "Any"}
          onChange={(e) => onChange("vipTier", e.target.value)}
          size="small"
        >
          {VIP_OPTIONS.map((vip) => (
            <MenuItem key={vip} value={vip}>
              {vip}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      {/* Language */}
      <Box>
        <TextField
          select
          fullWidth
          label="Preferred Language"
          value={formData.language || "All"}
          onChange={(e) => onChange("language", e.target.value)}
          size="small"
        >
          {LANGUAGE_OPTIONS.map((lang) => (
            <MenuItem key={lang} value={lang}>
              {lang}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      {/* Countries */}
      <Box sx={{ gridColumn: "1 / -1" }}>
        <TextField
          fullWidth
          label="Countries (2-letter codes)"
          placeholder="IN, US, GB"
          value={formData.countries || ""}
          onChange={(e) => onChange("countries", e.target.value)}
          size="small"
        />
      </Box>

      {/* Exclusions */}
      <Box sx={{ gridColumn: "1 / -1" }}>
        <Typography variant="subtitle2" sx={{ mb: 1 }}>
          Exclusion List
        </Typography>

        <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
          {EXCLUSION_OPTIONS.map((opt) => (
            <Chip
              key={opt}
              label={opt}
              clickable
              color={formData.exclusions?.includes(opt) ? "primary" : "default"}
              variant={
                formData.exclusions?.includes(opt) ? "filled" : "outlined"
              }
              onClick={() => toggleExclusion(opt)}
            />
          ))}
        </Stack>
      </Box>

      {/* Holdout Group */}
      <Box sx={{ gridColumn: "1 / -1" }}>
        <FormControlLabel
          control={
            <Switch
              checked={formData.holdoutGroup || false}
              onChange={(e) => onChange("holdoutGroup", e.target.checked)}
            />
          }
          label="Enable 5% Hold-out Group"
        />

        {formData.holdoutGroup && (
          <Alert severity="info">
            Hold-out group helps measure true campaign lift.
          </Alert>
        )}
      </Box>
    </Box>
  );
};

export default CampaignAudienceStep;
