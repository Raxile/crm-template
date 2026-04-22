import { Box, MenuItem, TextField } from "@mui/material";
import React from "react";
import { StepProps } from "../../types";

const CHANNEL_OPTIONS = [
  "Email",
  "SMS",
  "Push notification",
  "In-app message",
  "WhatsApp",
];

const CATEGORY_OPTIONS = [
  "Promotional",
  "Transactional",
  "Lifecycle",
  "Re-engagement",
  "Welcome",
];

const TemplateIdentityStep: React.FC<StepProps> = ({ formData, onChange }) => {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
        gap: 3,
      }}
    >
      <Box>
        <TextField
          fullWidth
          required
          label="Template Name"
          placeholder="e.g. Welcome Email — New Depositors"
          value={formData.templateName ?? ""}
          onChange={(e) => onChange("templateName", e.target.value)}
          size="small"
        />
      </Box>

      <Box>
        <TextField
          fullWidth
          label="Template ID"
          placeholder="Auto-generated"
          value={formData.templateId ?? ""}
          slotProps={{ input: { readOnly: true } }}
          size="small"
        />
      </Box>

      <Box>
        <TextField
          select
          fullWidth
          label="Channel"
          value={formData.channel ?? ""}
          onChange={(e) => onChange("channel", e.target.value)}
          size="small"
        >
          {CHANNEL_OPTIONS.map((ch) => (
            <MenuItem key={ch} value={ch}>
              {ch}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      <Box>
        <TextField
          select
          fullWidth
          label="Category"
          value={formData.category ?? ""}
          onChange={(e) => onChange("category", e.target.value)}
          size="small"
        >
          {CATEGORY_OPTIONS.map((cat) => (
            <MenuItem key={cat} value={cat}>
              {cat}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      <Box sx={{ gridColumn: "1 / -1" }}>
        <TextField
          fullWidth
          label="Description"
          placeholder="Brief description of this template's purpose"
          value={formData.description ?? ""}
          onChange={(e) => onChange("description", e.target.value)}
          size="small"
        />
      </Box>
    </Box>
  );
};

export default TemplateIdentityStep;
