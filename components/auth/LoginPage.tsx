'use client';

import { Box } from '@mui/material';
import LoginForm from './LoginForm';
import LoginHero from './LoginHero';

export default function LoginPage() {
  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: '100vh',
        width: '100%',
        overflow: 'hidden',
      }}
    >
      {/* ── Left: Form panel ──────────────────────────────────────────────── */}
      <Box
        sx={{
          flex: { xs: 1, md: '0 0 46%' },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          px: { xs: 2, sm: 4 },
          py: 6,
          backgroundColor: 'background.default',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <LoginForm />
      </Box>

      {/* ── Right: Hero panel (hidden on mobile) ──────────────────────────── */}
      <Box
        sx={{
          display: { xs: 'none', md: 'block' },
          flex: '1 1 54%',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <LoginHero />
      </Box>
    </Box>
  );
}
