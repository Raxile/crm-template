import { Box, TextField, MenuItem } from "@mui/material";
import React from "react";
import { SegmentFormData } from "../../hooks/useWizardForm";

const PURPOSE_OPTIONS = [
  "Retention",
  "Reactivation",
  "Bonus Campaign",
  "Fraud Review",
  "VIP Upgrade",
  "Other",
];

const TEAM_OPTIONS = [
  "CRM Team",
  "VIP Team",
  "Fraud Risk",
  "Payment",
  "Marketing",
];

const PRODUCT_VERTICAL_OPTIONS = [
  "Casino",
  "Poker",
  "Sports Betting",
  "Fintech",
  "Payment",
  "All",
];

const SegmentIdentity = ({
  formData,
  onChange,
}: {
  formData: SegmentFormData;
  onChange: (field: keyof SegmentFormData, value: string) => void;
}) => {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          md: "1fr 1fr",
        },
        gap: 3,
        width: "100%",
      }}
    >
      {/* Segment Name */}
      <Box>
        <TextField
          fullWidth
          label="Segment Name"
          value={formData.name || ""}
          onChange={(e) => onChange("name", e.target.value)}
          placeholder="Enter segment name"
          required
          size="small"
        />
      </Box>

      {/* Owner / Team (Dropdown) */}
      <Box>
        <TextField
          select
          fullWidth
          label="Owner / Team"
          value={formData.owner || ""}
          onChange={(e) => onChange("owner", e.target.value)}
          size="small"
        >
          {TEAM_OPTIONS.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      {/* Purpose */}
      <Box>
        <TextField
          select
          fullWidth
          label="Purpose"
          value={formData.purpose || ""}
          onChange={(e) => onChange("purpose", e.target.value)}
          size="small"
        >
          {PURPOSE_OPTIONS.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      {/* Product Vertical */}
      <Box>
        <TextField
          select
          fullWidth
          label="Product Vertical"
          value={formData.productVertical || ""}
          onChange={(e) => onChange("productVertical", e.target.value)}
          size="small"
        >
          {PRODUCT_VERTICAL_OPTIONS.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      {/* Description */}
      <Box sx={{ gridColumn: "1 / -1" }}>
        <TextField
          fullWidth
          label="Description / Purpose"
          value={formData.description || ""}
          onChange={(e) => onChange("description", e.target.value)}
          placeholder="Describe what this segment is used for..."
          multiline
          rows={4}
        />
      </Box>
    </Box>
  );
};

export default SegmentIdentity;
