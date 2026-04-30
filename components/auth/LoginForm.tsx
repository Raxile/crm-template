'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Box,
  Card,
  TextField,
  Button,
  Typography,
  Checkbox,
  FormControlLabel,
  InputAdornment,
  IconButton,
  CircularProgress,
  Link,
  Alert,
  alpha,
  useTheme,
} from '@mui/material';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import Image from 'next/image';
import { tigLogo } from '@/assets/png';

interface FormErrors {
  email?: string;
  password?: string;
  server?: string;
}

function LogoMark() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 4 }}>
      {/* Icon mark — mirrors the sidebar Logo exactly */}
      <Box
        sx={{
          width: 42,
          height: 42,
          borderRadius: '12px',
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          background: alpha('#000080', 0.08),
          transition: 'all 0.25s ease',
          '&::before': {
            content: '""',
            position: 'absolute',
            inset: 0,
            borderRadius: '12px',
            padding: '1px',
            background: '#000080',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
            opacity: 0.6,
          },
          '&:hover': {
            transform: 'scale(1.05)',
            boxShadow: `0 4px 20px ${alpha('#000080', 0.25)}`,
          },
        }}
      >
        <Image width={28} height={28} alt="logo" src={tigLogo} />
      </Box>

      {/* Wordmark — dark: white, light: navy gradient text */}
      <Box sx={{ whiteSpace: 'nowrap' }}>
        <Typography
          sx={{
            fontWeight: 900,
            fontSize: '1rem',
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
            ...(isDark
              ? { color: '#fff' }
              : {
                  background: '#000080',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }),
          }}
        >
          TRUEIGTECH
        </Typography>
        <Typography
          sx={{
            fontSize: '0.6rem',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'text.secondary',
            mt: 0.3,
          }}
        >
          CRM PLATFORM
        </Typography>
      </Box>
    </Box>
  );
}

export default function LoginForm() {
  const theme = useTheme();
  const router = useRouter();
  const isDark = theme.palette.mode === 'dark';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const clearError = (field: keyof FormErrors) =>
    setErrors((prev) => ({ ...prev, [field]: undefined }));

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!email) next.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Invalid email address';
    if (!password) next.password = 'Password is required';
    return next;
  };

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const data = await res.json();
        setErrors({ server: data.message ?? 'Login failed. Please try again.' });
        return;
      }
      router.push('/');
    } catch {
      setErrors({ server: 'Network error. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ width: '100%', maxWidth: 440, mx: 'auto', px: { xs: 2, sm: 0 } }}>
      <Card
        sx={{
          borderRadius: '20px',
          p: { xs: 3, sm: 4.5 },
          border: '1px solid',
          borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(17,24,39,0.09)',
          background: isDark ? 'rgba(19,25,41,0.88)' : 'rgba(255,255,255,0.94)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          boxShadow: isDark
            ? '0 24px 64px rgba(0,0,0,0.45), 0 4px 16px rgba(0,0,0,0.2)'
            : '0 24px 64px rgba(17,24,39,0.12), 0 4px 16px rgba(17,24,39,0.06)',
          transition: 'box-shadow 0.3s ease',
        }}
      >
        <LogoMark />

        <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.75, color: 'text.primary' }}>
          Welcome Back
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3.5 }}>
          Login to your CRM dashboard
        </Typography>

        <Box component="form" onSubmit={handleSubmit} noValidate>
          {/* Email */}
          <TextField
            fullWidth
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearError('email');
            }}
            error={!!errors.email}
            helperText={errors.email}
            sx={{ mb: 2.5 }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailOutlinedIcon
                      sx={{
                        fontSize: 18,
                        color: errors.email ? 'error.main' : 'text.secondary',
                        transition: 'color 0.2s ease',
                      }}
                    />
                  </InputAdornment>
                ),
              },
            }}
          />

          {/* Password */}
          <TextField
            fullWidth
            label="Password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              clearError('password');
            }}
            error={!!errors.password}
            helperText={errors.password}
            sx={{ mb: 2 }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlinedIcon
                      sx={{
                        fontSize: 18,
                        color: errors.password ? 'error.main' : 'text.secondary',
                        transition: 'color 0.2s ease',
                      }}
                    />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword((v) => !v)}
                      edge="end"
                      size="small"
                      aria-label={showPassword ? 'hide password' : 'show password'}
                      sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
                    >
                      {showPassword ? (
                        <VisibilityOffIcon fontSize="small" />
                      ) : (
                        <VisibilityIcon fontSize="small" />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />

          {/* Remember me + Forgot password */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              mb: 3,
              flexWrap: 'wrap',
              gap: 1,
            }}
          >
            <FormControlLabel
              control={
                <Checkbox
                  size="small"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  sx={{
                    color: 'text.secondary',
                    '&.Mui-checked': { color: 'primary.main' },
                    p: 0.75,
                  }}
                />
              }
              label={
                <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.813rem' }}>
                  Remember me
                </Typography>
              }
            />
            <Link
              href="#"
              underline="hover"
              sx={{
                fontSize: '0.813rem',
                color: 'primary.main',
                fontWeight: 500,
                '&:hover': { color: 'primary.dark' },
                transition: 'color 0.2s ease',
              }}
            >
              Forgot password?
            </Link>
          </Box>

          {/* Server error */}
          {errors.server && (
            <Alert severity="error" sx={{ mb: 2, borderRadius: '10px', fontSize: '0.85rem' }}>
              {errors.server}
            </Alert>
          )}

          {/* CTA */}
          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            disabled={loading}
            sx={{
              background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
              color: '#fff',
              fontWeight: 700,
              fontSize: '0.9375rem',
              borderRadius: '12px',
              py: 1.5,
              boxShadow: `0 4px 20px ${alpha(theme.palette.primary.main, 0.38)}`,
              '&:hover': {
                background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.secondary.dark} 100%)`,
                boxShadow: `0 6px 28px ${alpha(theme.palette.primary.main, 0.52)}`,
                transform: 'translateY(-1px)',
              },
              '&:active': { transform: 'translateY(0)' },
              '&.Mui-disabled': {
                background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.48)} 0%, ${alpha(theme.palette.secondary.main, 0.48)} 100%)`,
                color: 'rgba(255,255,255,0.65)',
              },
              transition: 'all 0.25s ease',
            }}
          >
            {loading ? <CircularProgress size={22} sx={{ color: '#fff' }} /> : 'Sign In'}
          </Button>
        </Box>

        <Typography
          variant="caption"
          sx={{ display: 'block', textAlign: 'center', mt: 3.5, color: 'text.secondary' }}
        >
          © 2026 TRUEIGTECH. All rights reserved.
        </Typography>
      </Card>
    </Box>
  );
}
