import {
  Box,
  Typography,
  Switch,
  FormControlLabel,
  Divider,
} from "@mui/material";
import React from "react";

const OPTIONS = [
  {
    key: "dryRun",
    title: "Dry-run size estimate",
    description: "Preview player count before saving (no campaign triggered)",
  },
  {
    key: "csvExport",
    title: "CSV export enabled",
    description: "Allow download of player list from this segment",
  },
  {
    key: "versioning",
    title: "Segment versioning",
    description: "Track population changes over time (audit trail)",
  },
];

const COMPLIANCE = [
  {
    key: "excludeSelfExcluded",
    title: "Exclude self-excluded players",
    description:
      "Auto-remove RG self-exclusions — recommended for bonus campaigns",
  },
  {
    key: "excludeKyc",
    title: "Exclude pending KYC",
    description: "Omit players awaiting identity verification",
  },
  {
    key: "gdpr",
    title: "GDPR suppression list",
    description: "Apply marketing opt-out suppression before export or push",
  },
];

const SegmentOptionsComplianceStep = ({ formData, onChange }) => {
  const handleToggle = (key: string) => {
    onChange(key, !formData[key]);
  };

  const renderToggle = (item) => (
    <Box
      key={item.key}
      sx={{
        p: 2,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        backgroundColor: "background.paper",
      }}
    >
      <FormControlLabel
        control={
          <Switch
            checked={!!formData[item.key]}
            onChange={() => handleToggle(item.key)}
          />
        }
        label={
          <Box>
            <Typography variant="body1" fontWeight={500}>
              {item.title}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {item.description}
            </Typography>
          </Box>
        }
        sx={{ alignItems: "flex-start", m: 0 }}
      />
    </Box>
  );

  return (
    <Box display="flex" flexDirection="column" gap={3}>
      {/* OPTIONS */}
      <Box>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Options
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr", // 1 column on mobile
              md: "1fr 1fr", // 2 columns on desktop (2×2 layout)
            },
            gap: 1,
            width: "100%",
          }}
        >
          {OPTIONS.map(renderToggle)}
        </Box>
      </Box>

      <Divider />

      {/* COMPLIANCE */}
      <Box sx={{ mt: 1 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Compliance
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr", // 1 column on mobile
              md: "1fr 1fr", // 2 columns on desktop (2×2 layout)
            },
            gap: 3,
            width: "100%",
          }}
        >
          {COMPLIANCE.map(renderToggle)}
        </Box>
      </Box>
    </Box>
  );
};

export default SegmentOptionsComplianceStep;
