"use client";

import {
  Box,
  Button,
  Typography,
  Alert,
  AlertTitle,
  Collapse,
  Paper,
  alpha,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import ErrorOutlineOutlinedIcon from "@mui/icons-material/ErrorOutlineOutlined";
import RefreshIcon from "@mui/icons-material/Refresh";
import HomeIcon from "@mui/icons-material/Home";
import BugReportIcon from "@mui/icons-material/BugReport";
import { useState } from "react";
import Link from "next/link";

export interface ErrorFallbackProps {
  error: Error & { digest?: string };
  /** Retry callback — re-fetches and re-renders the error boundary's children */
  onRetry?: () => void;
  /** Whether to show "Go to Dashboard" button */
  showHomeButton?: boolean;
  /** Optional override for the heading */
  title?: string;
  /** Optional override for the body text */
  description?: string;
}

/**
 * Reusable error fallback component.
 * Used by app/error.tsx and can be composed into custom error boundaries.
 */
export default function ErrorFallback({
  error,
  onRetry,
  showHomeButton = true,
  title = "Something went wrong",
  description = "An unexpected error occurred. Please try again, or return to the dashboard.",
}: Readonly<ErrorFallbackProps>) {
  const theme = useTheme();
  const [showDetails, setShowDetails] = useState(false);
  const isDev = process.env.NODE_ENV === "development";

  return (
    <Box
      role="alert"
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "60vh",
        p: 3,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          maxWidth: 520,
          width: "100%",
          p: { xs: 3, sm: 4 },
          borderRadius: 3,
          border: `1px solid ${alpha(theme.palette.error.main, 0.25)}`,
          background: alpha(theme.palette.error.main, 0.04),
          textAlign: "center",
        }}
      >
        {/* Icon */}
        <Box
          sx={{
            width: 72,
            height: 72,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: alpha(theme.palette.error.main, 0.12),
            mx: "auto",
            mb: 2.5,
          }}
        >
          <ErrorOutlineOutlinedIcon sx={{ fontSize: 36, color: "error.main" }} />
        </Box>

        {/* Heading */}
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
          {title}
        </Typography>

        {/* Description */}
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3, lineHeight: 1.7 }}>
          {description}
        </Typography>

        {/* Digest (always shown when present — safe to expose) */}
        {error.digest && (
          <Typography
            variant="caption"
            color="text.disabled"
            sx={{ display: "block", mb: 2, fontFamily: "monospace" }}
          >
            Error ID: {error.digest}
          </Typography>
        )}

        {/* Actions */}
        <Box
          sx={{
            display: "flex",
            gap: 1.5,
            justifyContent: "center",
            flexWrap: "wrap",
            mb: isDev ? 2.5 : 0,
          }}
        >
          {onRetry && (
            <Button
              variant="contained"
              color="primary"
              startIcon={<RefreshIcon />}
              onClick={onRetry}
            >
              Try again
            </Button>
          )}
          {showHomeButton && (
            <Link   href="/" >
            <Button
              variant="outlined"
              color="inherit"
              startIcon={<HomeIcon />}
            >
              Dashboard
            </Button>
            </Link>
          )}
        </Box>

        {/* Dev-only error details */}
        {isDev && (
          <>
            <Button
              size="small"
              startIcon={<BugReportIcon />}
              onClick={() => setShowDetails((v) => !v)}
              sx={{ color: "text.disabled", mb: 1 }}
            >
              {showDetails ? "Hide" : "Show"} error details
            </Button>
            <Collapse in={showDetails}>
              <Alert severity="error" sx={{ textAlign: "left" }}>
                <AlertTitle sx={{ fontFamily: "monospace", fontSize: "0.8rem" }}>
                  {error.message}
                </AlertTitle>
                {error.stack && (
                  <Box
                    component="pre"
                    sx={{
                      mt: 1,
                      fontSize: "0.7rem",
                      whiteSpace: "pre-wrap",
                      wordBreak: "break-word",
                      maxHeight: 200,
                      overflow: "auto",
                      opacity: 0.8,
                    }}
                  >
                    {error.stack}
                  </Box>
                )}
              </Alert>
            </Collapse>
          </>
        )}
      </Paper>
    </Box>
  );
}
