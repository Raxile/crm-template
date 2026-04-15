import { createTheme, alpha } from '@mui/material/styles';
import type { PaletteMode, ThemeOptions } from '@mui/material';

// ─── Module Augmentation for Custom Palette Keys ─────────────────────────────

declare module '@mui/material/styles' {
  interface Palette {
    sidebar: string;
    header: string;
    cardBorder: string;
    chartColors: string[];
  }
  interface PaletteOptions {
    sidebar?: string;
    header?: string;
    cardBorder?: string;
    chartColors?: string[];
  }
}

// ─── Color Tokens ─────────────────────────────────────────────────────────────

const DARK = {
  bg: {
    default: '#080B18',
    paper: '#0E1228',
    elevated: '#141830',
  },
  sidebar: '#060919',
  header: '#0A0D1F',
  primary: { main: '#6C63FF', light: '#9D97FF', dark: '#4A43CC', contrast: '#FFFFFF' },
  secondary: { main: '#00D4AA', light: '#33DDBB', dark: '#009977', contrast: '#001A14' },
  success: { main: '#00E676', light: '#33EB91', dark: '#00A152', contrast: '#001A0D' },
  error: { main: '#FF4560', light: '#FF7A8F', dark: '#CC1234', contrast: '#FFFFFF' },
  warning: { main: '#FFB300', light: '#FFD54F', dark: '#E65100', contrast: '#1A0D00' },
  info: { main: '#29B6F6', light: '#73CFFA', dark: '#0086C3', contrast: '#001929' },
  text: { primary: '#E2E8F4', secondary: '#8A95B4', disabled: '#3D4566' },
  divider: 'rgba(255, 255, 255, 0.06)',
  border: 'rgba(255, 255, 255, 0.08)',
  chart: ['#6C63FF', '#00D4AA', '#FF4560', '#FFB300', '#29B6F6', '#AB47BC'],
  action: {
    hover: 'rgba(108, 99, 255, 0.08)',
    selected: 'rgba(108, 99, 255, 0.14)',
    hoverOpacity: 0.08,
    selectedOpacity: 0.14,
    disabledOpacity: 0.36,
    focusOpacity: 0.12,
    activatedOpacity: 0.24,
  },
} as const;

const LIGHT = {
  bg: {
    default: '#EFF2FA',
    paper: '#FFFFFF',
    elevated: '#F7F9FF',
  },
  sidebar: '#111733',
  header: '#FFFFFF',
  primary: { main: '#5B54E8', light: '#8B86EF', dark: '#3A34C4', contrast: '#FFFFFF' },
  secondary: { main: '#00B89A', light: '#33C9AE', dark: '#007A67', contrast: '#FFFFFF' },
  success: { main: '#00C853', light: '#33D375', dark: '#007A32', contrast: '#FFFFFF' },
  error: { main: '#E53935', light: '#EF6D6A', dark: '#B71C1C', contrast: '#FFFFFF' },
  warning: { main: '#F57C00', light: '#F89D3F', dark: '#BF360C', contrast: '#FFFFFF' },
  info: { main: '#0288D1', light: '#35A4DC', dark: '#01579B', contrast: '#FFFFFF' },
  text: { primary: '#111827', secondary: '#6B7A9F', disabled: '#B0BAD3' },
  divider: 'rgba(0, 0, 0, 0.07)',
  border: 'rgba(0, 0, 0, 0.09)',
  chart: ['#5B54E8', '#00B89A', '#E53935', '#F57C00', '#0288D1', '#8E24AA'],
  action: {
    hover: 'rgba(91, 84, 232, 0.06)',
    selected: 'rgba(91, 84, 232, 0.1)',
    hoverOpacity: 0.06,
    selectedOpacity: 0.1,
    disabledOpacity: 0.36,
    focusOpacity: 0.12,
    activatedOpacity: 0.2,
  },
} as const;

// ─── Design Tokens ─────────────────────────────────────────────────────────────

export function getDesignTokens(mode: PaletteMode): ThemeOptions {
  const t = mode === 'dark' ? DARK : LIGHT;

  return {
    palette: {
      mode,
      primary: t.primary,
      secondary: t.secondary,
      success: t.success,
      error: t.error,
      warning: t.warning,
      info: t.info,

      background: {
        default: t.bg.default,
        paper: t.bg.paper,
      },

      text: t.text,
      divider: t.divider,

      action: {
        hover: t.action.hover,
        selected: t.action.selected,
        hoverOpacity: t.action.hoverOpacity,
        selectedOpacity: t.action.selectedOpacity,
        disabledOpacity: t.action.disabledOpacity,
        focusOpacity: t.action.focusOpacity,
        activatedOpacity: t.action.activatedOpacity,
      },

      // ── Custom keys ──────────────────────────────────────────────────────────
      sidebar: t.sidebar,
      header: t.header,
      cardBorder: t.border,
      chartColors: [...t.chart],
    },

    // ─── Typography ──────────────────────────────────────────────────────────

    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica Neue", Arial, sans-serif',
      fontWeightMedium: 500,
      fontWeightBold: 700,

      h1: { fontSize: '2.5rem', fontWeight: 700, lineHeight: 1.2, letterSpacing: '-0.02em' },
      h2: { fontSize: '2rem', fontWeight: 700, lineHeight: 1.25, letterSpacing: '-0.015em' },
      h3: { fontSize: '1.625rem', fontWeight: 600, lineHeight: 1.3, letterSpacing: '-0.01em' },
      h4: { fontSize: '1.375rem', fontWeight: 600, lineHeight: 1.35 },
      h5: { fontSize: '1.125rem', fontWeight: 600, lineHeight: 1.4 },
      h6: { fontSize: '0.975rem', fontWeight: 600, lineHeight: 1.45 },

      subtitle1: { fontSize: '0.938rem', fontWeight: 500, lineHeight: 1.5 },
      subtitle2: { fontSize: '0.813rem', fontWeight: 500, lineHeight: 1.55 },

      body1: { fontSize: '0.938rem', lineHeight: 1.6 },
      body2: { fontSize: '0.813rem', lineHeight: 1.6 },

      caption: { fontSize: '0.75rem', lineHeight: 1.5, letterSpacing: '0.02em' },
      overline: { fontSize: '0.688rem', fontWeight: 600, lineHeight: 1.5, letterSpacing: '0.08em', textTransform: 'uppercase' },

      button: { fontSize: '0.875rem', fontWeight: 600, textTransform: 'none', letterSpacing: '0.01em' },
    },

    // ─── Shape ───────────────────────────────────────────────────────────────

    shape: { borderRadius: 10 },

    // ─── Shadows ─────────────────────────────────────────────────────────────

    shadows: [
      'none',
      mode === 'dark'
        ? '0 1px 3px rgba(0,0,0,0.5)'
        : '0 1px 3px rgba(0,0,0,0.08)',
      mode === 'dark'
        ? '0 2px 8px rgba(0,0,0,0.55)'
        : '0 2px 8px rgba(0,0,0,0.10)',
      mode === 'dark'
        ? '0 4px 16px rgba(0,0,0,0.6)'
        : '0 4px 16px rgba(0,0,0,0.12)',
      mode === 'dark'
        ? '0 6px 24px rgba(0,0,0,0.65)'
        : '0 6px 24px rgba(0,0,0,0.14)',
      mode === 'dark'
        ? '0 8px 32px rgba(0,0,0,0.7)'
        : '0 8px 32px rgba(0,0,0,0.16)',
      ...new Array(19).fill('none'),
    ] as ThemeOptions['shadows'],

    // ─── Component Overrides ─────────────────────────────────────────────────

    components: {
      // ── MuiCssBaseline ────────────────────────────────────────────────────
      MuiCssBaseline: {
        styleOverrides: {
          '*': { boxSizing: 'border-box' },
          html: { scrollBehavior: 'smooth' },
          body: {
            backgroundColor: t.bg.default,
            color: t.text.primary,
            overflowX: 'hidden',
          },
          '::-webkit-scrollbar': { width: 6, height: 6 },
          '::-webkit-scrollbar-track': {
            background: mode === 'dark' ? '#0E1228' : '#EFF2FA',
          },
          '::-webkit-scrollbar-thumb': {
            borderRadius: 8,
            background: mode === 'dark'
              ? 'rgba(108, 99, 255, 0.35)'
              : 'rgba(91, 84, 232, 0.30)',
          },
          '::-webkit-scrollbar-thumb:hover': {
            background: mode === 'dark'
              ? 'rgba(108, 99, 255, 0.6)'
              : 'rgba(91, 84, 232, 0.55)',
          },
        },
      },

      // ── MuiButton ─────────────────────────────────────────────────────────
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: ({ ownerState, theme }) => ({
            borderRadius: 8,
            textTransform: 'none',
            fontWeight: 600,
            letterSpacing: '0.01em',
            transition: 'all 0.2s ease',
            ...(ownerState.variant === 'contained' && {
              '&:hover': {
                transform: 'translateY(-1px)',
                boxShadow: `0 4px 20px ${alpha(theme.palette.primary.main, 0.35)}`,
              },
              '&:active': { transform: 'translateY(0px)' },
            }),
            ...(ownerState.variant === 'outlined' && {
              borderColor: t.border,
              '&:hover': {
                borderColor: theme.palette.primary.main,
                backgroundColor: alpha(theme.palette.primary.main, 0.06),
              },
            }),
          }),
          sizeSmall: { padding: '5px 14px', fontSize: '0.8125rem' },
          sizeMedium: { padding: '8px 20px' },
          sizeLarge: { padding: '11px 28px', fontSize: '0.9375rem' },
        },
      },

      // ── MuiIconButton ─────────────────────────────────────────────────────
      MuiIconButton: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: 8,
            transition: 'all 0.2s ease',
            '&:hover': {
              backgroundColor: alpha(theme.palette.primary.main, 0.08),
            },
          }),
        },
      },

      // ── MuiCard ───────────────────────────────────────────────────────────
      MuiCard: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            borderRadius: 14,
            border: `1px solid ${t.border}`,
            background: t.bg.paper,
            transition: 'box-shadow 0.2s ease, border-color 0.2s ease',
            '&:hover': {
              borderColor: mode === 'dark'
                ? 'rgba(108, 99, 255, 0.22)'
                : 'rgba(91, 84, 232, 0.20)',
            },
          },
        },
      },

      // ── MuiCardContent ────────────────────────────────────────────────────
      MuiCardContent: {
        styleOverrides: {
          root: { padding: 20, '&:last-child': { paddingBottom: 20 } },
        },
      },

      // ── MuiPaper ──────────────────────────────────────────────────────────
      MuiPaper: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            border: `1px solid ${t.border}`,
            background: t.bg.paper,
          },
          elevation1: {
            boxShadow: mode === 'dark'
              ? '0 2px 12px rgba(0,0,0,0.5)'
              : '0 2px 12px rgba(0,0,0,0.08)',
          },
        },
      },

      // ── MuiAppBar ─────────────────────────────────────────────────────────
      MuiAppBar: {
        defaultProps: { elevation: 0, color: 'transparent' },
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            backgroundColor: t.header,
            borderBottom: `1px solid ${t.border}`,
            backdropFilter: mode === 'dark' ? 'blur(12px)' : 'none',
          },
        },
      },

      // ── MuiDrawer ─────────────────────────────────────────────────────────
      MuiDrawer: {
        styleOverrides: {
          paper: {
            backgroundImage: 'none',
            backgroundColor: t.sidebar,
            borderRight: `1px solid ${t.border}`,
          },
        },
      },

      // ── MuiTextField / MuiOutlinedInput ───────────────────────────────────
      MuiOutlinedInput: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: 8,
            backgroundColor: mode === 'dark'
              ? 'rgba(255,255,255,0.03)'
              : 'rgba(0,0,0,0.02)',
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: t.border,
              transition: 'border-color 0.2s ease',
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: mode === 'dark'
                ? 'rgba(255,255,255,0.20)'
                : 'rgba(0,0,0,0.20)',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: theme.palette.primary.main,
              borderWidth: 1.5,
            },
          }),
          input: { padding: '10px 14px', fontSize: '0.9rem' },
        },
      },

      MuiInputLabel: {
        styleOverrides: {
          root: { fontSize: '0.875rem' },
        },
      },

      // ── MuiTable ──────────────────────────────────────────────────────────
      MuiTable: {
        styleOverrides: {
          root: { borderCollapse: 'separate', borderSpacing: 0 },
        },
      },

      MuiTableHead: {
        styleOverrides: {
          root: {
            '& .MuiTableCell-head': {
              backgroundColor: mode === 'dark' ? t.bg.elevated : '#F1F4FC',
              color: t.text.secondary,
              fontWeight: 600,
              fontSize: '0.75rem',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              borderBottom: `1px solid ${t.border}`,
            },
          },
        },
      },

      MuiTableRow: {
        styleOverrides: {
          root: {
            transition: 'background-color 0.15s ease',
            '&:hover': {
              backgroundColor: mode === 'dark'
                ? 'rgba(108, 99, 255, 0.05)'
                : 'rgba(91, 84, 232, 0.04)',
            },
            '&:last-child td': { borderBottom: 0 },
          },
        },
      },

      MuiTableCell: {
        styleOverrides: {
          root: {
            borderBottom: `1px solid ${t.divider}`,
            padding: '13px 16px',
            fontSize: '0.875rem',
          },
        },
      },

      // ── MuiChip ───────────────────────────────────────────────────────────
      MuiChip: {
        styleOverrides: {
          root: ({ ownerState, theme }) => ({
            borderRadius: 6,
            fontWeight: 600,
            fontSize: '0.75rem',
            height: 26,
            ...(ownerState.color === 'success' && ownerState.variant === 'filled' && {
              backgroundColor: alpha(theme.palette.success.main, 0.15),
              color: theme.palette.success.main,
            }),
            ...(ownerState.color === 'error' && ownerState.variant === 'filled' && {
              backgroundColor: alpha(theme.palette.error.main, 0.15),
              color: theme.palette.error.main,
            }),
            ...(ownerState.color === 'warning' && ownerState.variant === 'filled' && {
              backgroundColor: alpha(theme.palette.warning.main, 0.15),
              color: theme.palette.warning.main,
            }),
            ...(ownerState.color === 'info' && ownerState.variant === 'filled' && {
              backgroundColor: alpha(theme.palette.info.main, 0.15),
              color: theme.palette.info.main,
            }),
          }),
        },
      },

      // ── MuiTooltip ────────────────────────────────────────────────────────
      MuiTooltip: {
        defaultProps: { arrow: true },
        styleOverrides: {
          tooltip: {
            backgroundColor: mode === 'dark' ? '#1C2140' : '#1F2345',
            color: '#E2E8F4',
            fontSize: '0.75rem',
            fontWeight: 500,
            borderRadius: 6,
            padding: '6px 10px',
            border: `1px solid ${t.border}`,
          },
          arrow: { color: mode === 'dark' ? '#1C2140' : '#1F2345' },
        },
      },

      // ── MuiDivider ────────────────────────────────────────────────────────
      MuiDivider: {
        styleOverrides: {
          root: { borderColor: t.divider },
        },
      },

      // ── MuiListItemButton ─────────────────────────────────────────────────
      MuiListItemButton: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: 8,
            margin: '2px 8px',
            padding: '8px 12px',
            transition: 'all 0.18s ease',
            '&:hover': {
              backgroundColor: alpha(theme.palette.primary.main, 0.08),
            },
            '&.Mui-selected': {
              backgroundColor: alpha(theme.palette.primary.main, 0.14),
              color: theme.palette.primary.main,
              '&:hover': {
                backgroundColor: alpha(theme.palette.primary.main, 0.2),
              },
              '& .MuiListItemIcon-root': { color: theme.palette.primary.main },
            },
          }),
        },
      },

      MuiListItemIcon: {
        styleOverrides: {
          root: { minWidth: 38, color: t.text.secondary },
        },
      },

      // ── MuiAvatar ─────────────────────────────────────────────────────────
      MuiAvatar: {
        styleOverrides: {
          root: {
            backgroundColor: mode === 'dark'
              ? 'rgba(108, 99, 255, 0.25)'
              : 'rgba(91, 84, 232, 0.15)',
            color: mode === 'dark' ? '#9D97FF' : '#5B54E8',
            fontWeight: 600,
          },
        },
      },

      // ── MuiDialog ─────────────────────────────────────────────────────────
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: 14,
            border: `1px solid ${t.border}`,
            backgroundImage: 'none',
          },
        },
      },

      // ── MuiMenu / MuiPopover ──────────────────────────────────────────────
      MuiMenu: {
        styleOverrides: {
          paper: {
            borderRadius: 10,
            border: `1px solid ${t.border}`,
            backgroundImage: 'none',
            boxShadow: mode === 'dark'
              ? '0 8px 32px rgba(0,0,0,0.7)'
              : '0 8px 32px rgba(0,0,0,0.14)',
          },
        },
      },

      MuiMenuItem: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: 6,
            margin: '2px 6px',
            padding: '8px 12px',
            fontSize: '0.875rem',
            transition: 'background-color 0.15s ease',
            '&:hover': {
              backgroundColor: alpha(theme.palette.primary.main, 0.08),
            },
          }),
        },
      },

      // ── MuiLinearProgress ─────────────────────────────────────────────────
      MuiLinearProgress: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            height: 6,
            backgroundColor: mode === 'dark'
              ? 'rgba(255,255,255,0.06)'
              : 'rgba(0,0,0,0.07)',
          },
          bar: { borderRadius: 8 },
        },
      },

      // ── MuiSkeleton ───────────────────────────────────────────────────────
      MuiSkeleton: {
        defaultProps: { animation: 'wave' },
        styleOverrides: {
          root: {
            backgroundColor: mode === 'dark'
              ? 'rgba(255,255,255,0.05)'
              : 'rgba(0,0,0,0.06)',
          },
        },
      },

      // ── MuiBadge ──────────────────────────────────────────────────────────
      MuiBadge: {
        styleOverrides: {
          badge: { fontWeight: 700, fontSize: '0.65rem' },
        },
      },

      // ── MuiSwitch ─────────────────────────────────────────────────────────
      MuiSwitch: {
        styleOverrides: {
          root: { padding: 8 },
          track: {
            borderRadius: 12,
            backgroundColor: mode === 'dark'
              ? 'rgba(255,255,255,0.15)'
              : 'rgba(0,0,0,0.18)',
          },
          thumb: {
            boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
          },
        },
      },

      // ── MuiTabs ───────────────────────────────────────────────────────────
      MuiTabs: {
        styleOverrides: {
          indicator: ({ theme }) => ({
            height: 2.5,
            borderRadius: 2,
            backgroundColor: theme.palette.primary.main,
          }),
        },
      },

      MuiTab: {
        styleOverrides: {
          root: ({ theme }) => ({
            textTransform: 'none',
            fontWeight: 500,
            fontSize: '0.875rem',
            color: t.text.secondary,
            '&.Mui-selected': {
              color: theme.palette.primary.main,
              fontWeight: 600,
            },
          }),
        },
      },

      // ── MuiAlert ──────────────────────────────────────────────────────────
      MuiAlert: {
        styleOverrides: {
          root: ({ ownerState }) => ({
            borderRadius: 10,
            fontSize: '0.875rem',
            ...(ownerState.variant === 'standard' && ownerState.color === 'success' && {
              backgroundColor: mode === 'dark' ? 'rgba(0,230,118,0.1)' : 'rgba(0,200,83,0.1)',
              border: `1px solid ${mode === 'dark' ? 'rgba(0,230,118,0.25)' : 'rgba(0,200,83,0.25)'}`,
            }),
            ...(ownerState.variant === 'standard' && ownerState.color === 'error' && {
              backgroundColor: mode === 'dark' ? 'rgba(255,69,96,0.1)' : 'rgba(229,57,53,0.1)',
              border: `1px solid ${mode === 'dark' ? 'rgba(255,69,96,0.25)' : 'rgba(229,57,53,0.25)'}`,
            }),
            ...(ownerState.variant === 'standard' && ownerState.color === 'warning' && {
              backgroundColor: mode === 'dark' ? 'rgba(255,179,0,0.1)' : 'rgba(245,124,0,0.1)',
              border: `1px solid ${mode === 'dark' ? 'rgba(255,179,0,0.25)' : 'rgba(245,124,0,0.25)'}`,
            }),
            ...(ownerState.variant === 'standard' && ownerState.color === 'info' && {
              backgroundColor: mode === 'dark' ? 'rgba(41,182,246,0.1)' : 'rgba(2,136,209,0.1)',
              border: `1px solid ${mode === 'dark' ? 'rgba(41,182,246,0.25)' : 'rgba(2,136,209,0.25)'}`,
            }),
          }),
        },
      },
    },
  };
}

// ─── Default Export (dark mode) ───────────────────────────────────────────────

const theme = createTheme(getDesignTokens('dark'));

export default theme;
