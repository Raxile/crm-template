"use client";

import { Box, Button, ButtonGroup, Typography } from "@mui/material";
import React, { useState } from "react";
import { ContentViewMode, StepProps } from "../../types";

const DEFAULT_HTML = `<!DOCTYPE html>
<html>
  <head><meta charset="UTF-8" /></head>
  <body>
    <h1>Hello, {{player.firstName}}!</h1>
    <p>Claim your <strong>{{bonus.name}}</strong> now.</p>
  </body>
</html>`;

const VIEW_MODES: ContentViewMode[] = ["WYSIWYG", "HTML / JSON"];

const TemplateContentStep: React.FC<StepProps> = ({ formData, onChange }) => {
  const [viewMode, setViewMode] = useState<ContentViewMode>("WYSIWYG");

  const displayHtml =
    formData.bodyContent !== undefined && formData.bodyContent !== ""
      ? formData.bodyContent
      : DEFAULT_HTML;

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <Typography variant="subtitle2">Content View</Typography>
        <ButtonGroup size="small" variant="outlined">
          {VIEW_MODES.map((mode) => (
            <Button
              key={mode}
              variant={viewMode === mode ? "contained" : "outlined"}
              onClick={() => setViewMode(mode)}
            >
              {mode}
            </Button>
          ))}
        </ButtonGroup>
      </Box>

      {viewMode === "WYSIWYG" ? (
        <Box
          component="textarea"
          value={formData.bodyContent ?? ""}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
            onChange("bodyContent", e.target.value)
          }
          placeholder="Write your message body here…"
          sx={(theme) => ({
            width: "100%",
            minHeight: 140,
            padding: "12px",
            borderRadius: "8px",
            border: `1px solid ${theme.palette.divider}`,
            backgroundColor: theme.palette.background.paper,
            color: theme.palette.text.primary,
            fontFamily: theme.typography.body1.fontFamily,
            fontSize: theme.typography.body2.fontSize,
            resize: "vertical",
            outline: "none",
            "&:focus": {
              borderColor: theme.palette.primary.main,
            },
          })}
        />
      ) : (
        <Box
          component="pre"
          sx={(theme) => ({
            width: "100%",
            minHeight: 140,
            margin: 0,
            padding: "12px",
            borderRadius: "8px",
            border: `1px solid ${theme.palette.divider}`,
            backgroundColor:
              theme.palette.mode === "dark"
                ? theme.palette.grey[900]
                : theme.palette.grey[50],
            color: theme.palette.text.primary,
            fontFamily: "monospace",
            fontSize: "0.8rem",
            overflowX: "auto",
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
          })}
        >
          {displayHtml}
        </Box>
      )}
    </Box>
  );
};

export default TemplateContentStep;
