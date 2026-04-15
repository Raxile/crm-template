"use client";

import { Box, Typography, alpha, useTheme } from "@mui/material";

export default function Footer() {
  const theme = useTheme();

  return (
    <Box
      component="footer"
      sx={{
        mt: "auto",
        py: 2.5,
        px: 3,
        borderTop: "1px solid",
        borderColor: "divider",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "background.paper",
        transition: "background-color 0.3s ease, border-color 0.3s ease",
        flexShrink: 0,
      }}
    >
      <Typography
        variant="body2"
        sx={{
          opacity: 0.72,
          color: "text.secondary",
          fontWeight: 500,
          letterSpacing: "0.01em",
          transition: "opacity 0.2s ease",
          userSelect: "none",
          "&:hover": {
            opacity: 1,
            textShadow:
              theme.palette.mode === "dark"
                ? `0 0 12px ${alpha(theme.palette.primary.main, 0.35)}`
                : "none",
          },
        }}
      >
        Created with{" "}
        <Box
          component="span"
          sx={{
            color: "error.main",
            mx: 0.25,
            display: "inline-block",
            transition: "transform 0.2s ease",
            "footer:hover &": { transform: "scale(1.2)" },
          }}
        >
          ❤️
        </Box>{" "}
        by{" "}
        <Box
          component="span"
          sx={{
            fontWeight: 700,
            background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          TrueigTech
        </Box>
      </Typography>
    </Box>
  );
}
