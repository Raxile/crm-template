import { Box, TextField, Typography } from "@mui/material";
import React from "react";
import { StepProps } from "../../types";

const PREVIEW_TOKENS: Record<string, string> = {
  "{{player.firstName}}": "James",
  "{{bonus.name}}": "50% Reload Bonus",
};

function resolvePreview(subject: string): string {
  return Object.entries(PREVIEW_TOKENS).reduce(
    (str, [token, value]) => str.replaceAll(token, value),
    subject,
  );
}

const TemplateSubjectStep: React.FC<StepProps> = ({ formData, onChange }) => {
  const preview = resolvePreview(formData.subjectLine ?? "");
  const hasSubject =
    formData.subjectLine !== undefined && formData.subjectLine !== "";

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
        gap: 3,
      }}
    >
      <Box sx={{ gridColumn: "1 / -1" }}>
        <TextField
          fullWidth
          label="Subject Line"
          placeholder="e.g. Hey {{player.firstName}}, your {{bonus.name}} is waiting!"
          value={formData.subjectLine ?? ""}
          onChange={(e) => onChange("subjectLine", e.target.value)}
          size="small"
        />

        <Box
          sx={(theme) => ({
            mt: 1,
            px: 1.5,
            py: 0.75,
            borderRadius: 1,
            backgroundColor:
              theme.palette.mode === "dark"
                ? theme.palette.grey[900]
                : theme.palette.grey[100],
            border: `1px dashed ${theme.palette.divider}`,
            minHeight: 36,
            display: "flex",
            alignItems: "center",
          })}
        >
          <Typography
            variant="body2"
            sx={(theme) => ({
              color: hasSubject
                ? theme.palette.text.primary
                : theme.palette.text.disabled,
              fontStyle: hasSubject ? "normal" : "italic",
            })}
          >
            {hasSubject
              ? `Preview: ${preview}`
              : "Preview will appear here once you type a subject line…"}
          </Typography>
        </Box>
      </Box>

      <Box sx={{ gridColumn: "1 / -1" }}>
        <TextField
          fullWidth
          label="Preheader Text"
          placeholder="Short summary shown after the subject in inbox"
          value={formData.preheaderText ?? ""}
          onChange={(e) => onChange("preheaderText", e.target.value)}
          size="small"
        />
      </Box>
    </Box>
  );
};

export default TemplateSubjectStep;
