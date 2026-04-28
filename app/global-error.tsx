'use client';

// global-error.tsx replaces the root layout when an error occurs in it.
// Must render its own <html> and <body> — ThemeRegistry is unavailable here.
// Uses inline MUI ThemeProvider so styling still matches the app palette.

import { useEffect } from 'react';
import { Box, Button, Typography, ThemeProvider, CssBaseline, alpha } from '@mui/material';
import { createTheme } from '@mui/material/styles';
import RefreshIcon from '@mui/icons-material/Refresh';
import ErrorOutlineOutlinedIcon from '@mui/icons-material/ErrorOutlineOutlined';
import { getDesignTokens } from '../components/layout/theme/theme';
import { useErrorLogger } from '../hooks/useErrorLogger';

interface GlobalErrorProps {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}

// Standalone theme — mirrors ThemeRegistry but without the SSR cache overhead.
const fallbackTheme = createTheme(getDesignTokens('dark'));

function GlobalErrorUI({ error, unstable_retry }: Readonly<GlobalErrorProps>) {
  const { logError } = useErrorLogger();

  useEffect(() => {
    logError(error, 'global-error-boundary');
  }, [error, logError]);

  return (
    <ThemeProvider theme={fallbackTheme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          bgcolor: 'background.default',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 3,
        }}
      >
        <Box
          sx={{
            maxWidth: 480,
            width: '100%',
            textAlign: 'center',
            p: { xs: 3, sm: 4.5 },
            borderRadius: 3,
            border: `1px solid ${alpha(fallbackTheme.palette.error.main, 0.25)}`,
            bgcolor: alpha(fallbackTheme.palette.error.main, 0.04),
          }}
        >
          <Box
            sx={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              bgcolor: alpha(fallbackTheme.palette.error.main, 0.12),
              mx: 'auto',
              mb: 3,
            }}
          >
            <ErrorOutlineOutlinedIcon sx={{ fontSize: 40, color: 'error.main' }} />
          </Box>

          <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
            Something went wrong
          </Typography>

          <Typography variant="body1" color="text.secondary" sx={{ mb: 1, lineHeight: 1.7 }}>
            A critical error occurred. The page could not be rendered.
          </Typography>

          {error.digest && (
            <Typography
              variant="caption"
              color="text.disabled"
              sx={{ display: 'block', mb: 3, fontFamily: 'monospace' }}
            >
              Error ID: {error.digest}
            </Typography>
          )}

          {!error.digest && <Box sx={{ mb: 3 }} />}

          <Button
            variant="contained"
            color="primary"
            size="large"
            startIcon={<RefreshIcon />}
            onClick={unstable_retry}
          >
            Try again
          </Button>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default function GlobalError({ error, unstable_retry }: Readonly<GlobalErrorProps>) {
  return (
    <html lang="en">
      <body>
        <GlobalErrorUI error={error} unstable_retry={unstable_retry} />
      </body>
    </html>
  );
}
