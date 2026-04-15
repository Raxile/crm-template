import { createTheme, alpha } from '@mui/material/styles';
import type { PaletteMode, ThemeOptions } from '@mui/material';

// ─── Module Augmentation ──────────────────────────────────────────────────────

declare module '@mui/material/styles' {
  interface Palette {
    sidebar: string;
    header: string;
    cardBorder: string;
    chartColors: string[];
    /** Semantic border tokens — use these instead of raw rgba */
    border: {
      subtle: string;   // dividers, barely-there separators
      default: string;  // standard UI borders — clearly visible
      strong: string;   // hover / active / focus ring
      focus: string;    // keyboard focus outline
    };
    /** Layered surface tokens for depth hierarchy */
    surface: {
      default: string;  // page-level background
      raised: string;   // cards, panels
      overlay: string;  // menus, popovers, modals
    };
  }
  interface PaletteOptions {
    sidebar?: string;
    header?: string;
    cardBorder?: string;
    chartColors?: string[];
    border?: {
      subtle?: string;
      default?: string;
      strong?: string;
      focus?: string;
    };
    surface?: {
      default?: string;
      raised?: string;
      overlay?: string;
    };
  }
}

// ─── Color Tokens ─────────────────────────────────────────────────────────────
//
// DESIGN DECISIONS
// ─ Dark:  deep navy-charcoal base (not pure black). Three background layers
//           give clear depth. Borders are 2-3× brighter than the old theme.
// ─ Light: cool blue-grey default (not pure white). Cards sit on a tinted bg
//           so they feel "raised". Borders use slate tones, WCAG-safe.

const DARK = {
  bg: {
    default:  '#0C0F1D',  // page canvas  — deep navy
    paper:    '#131929',  // card surface — one step lighter
    elevated: '#1A2236',  // floating panels — clearly distinct
  },

  // Custom surface tokens
  surface: {
    default: '#131929',   // same as paper — base card
    raised:  '#1A2236',   // sidesheets, dropdowns
    overlay: '#1E2A40',   // menus, modals — topmost layer
  },

  // Semantic border scale — each step is ~2× opacity of previous
  border: {
    subtle:  'rgba(255,255,255,0.07)',  // dividers
    default: 'rgba(255,255,255,0.13)',  // standard — clearly visible
    strong:  'rgba(255,255,255,0.24)',  // hover, active states
    // focus is derived from primary.main at render time
  },

  sidebar: '#090C18',
  header:  'rgba(12,15,29,0.80)',   // glassmorphic — bg.default at 80 %

  primary:   { main: '#6C63FF', light: '#9D97FF', dark: '#4A43CC', contrast: '#FFFFFF' },
  secondary: { main: '#00D4AA', light: '#33DDBB', dark: '#009977', contrast: '#001A14' },
  success:   { main: '#00E676', light: '#33EB91', dark: '#00A152', contrast: '#001A0D' },
  error:     { main: '#FF4560', light: '#FF7A8F', dark: '#CC1234', contrast: '#FFFFFF' },
  warning:   { main: '#FFB300', light: '#FFD54F', dark: '#E65100', contrast: '#1A0D00' },
  info:      { main: '#29B6F6', light: '#73CFFA', dark: '#0086C3', contrast: '#001929' },

  text: {
    primary:   '#E8ECF4',   // warm white — readable without glare
    secondary: '#8892AA',   // muted but clearly legible
    disabled:  '#404870',   // low contrast, for truly inactive states
  },

  divider: 'rgba(255,255,255,0.07)',   // matches border.subtle
  chart: ['#6C63FF', '#00D4AA', '#FF4560', '#FFB300', '#29B6F6', '#AB47BC'],

  action: {
    hover:            'rgba(108,99,255,0.10)',
    selected:         'rgba(108,99,255,0.18)',
    hoverOpacity:      0.10,
    selectedOpacity:   0.18,
    disabledOpacity:   0.36,
    focusOpacity:      0.14,
    activatedOpacity:  0.24,
  },
} as const;

const LIGHT = {
  bg: {
    default:  '#EFF2FA',   // cool blue-grey canvas — not pure white
    paper:    '#FFFFFF',   // cards sit higher than the page
    elevated: '#F7F9FF',   // tinted elevated surface
  },

  surface: {
    default: '#EFF2FA',    // page canvas
    raised:  '#FFFFFF',    // card/panel surface
    overlay: '#FFFFFF',    // menus, popovers
  },

  border: {
    subtle:  'rgba(17,24,39,0.08)',   // dividers — soft but present
    default: 'rgba(17,24,39,0.14)',   // standard — clearly visible, WCAG safe
    strong:  'rgba(17,24,39,0.24)',   // hover, active, prominent
    // focus is derived from primary.main at render time
  },

  sidebar: '#111827',    // dark sidebar — classic SaaS contrast pattern
  header:  'rgba(255,255,255,0.92)',

  primary:   { main: '#5B54E8', light: '#8B86EF', dark: '#3A34C4', contrast: '#FFFFFF' },
  secondary: { main: '#00B89A', light: '#33C9AE', dark: '#007A67', contrast: '#FFFFFF' },
  success:   { main: '#00C853', light: '#33D375', dark: '#007A32', contrast: '#FFFFFF' },
  error:     { main: '#E53935', light: '#EF6D6A', dark: '#B71C1C', contrast: '#FFFFFF' },
  warning:   { main: '#F57C00', light: '#F89D3F', dark: '#BF360C', contrast: '#FFFFFF' },
  info:      { main: '#0288D1', light: '#35A4DC', dark: '#01579B', contrast: '#FFFFFF' },

  text: {
    primary:   '#111827',   // near-black for maximum readability
    secondary: '#6B7A9F',   // clearly secondary but not too dim
    disabled:  '#B0BAD3',   // very low contrast — strictly for disabled
  },

  divider: 'rgba(17,24,39,0.08)',
  chart: ['#5B54E8', '#00B89A', '#E53935', '#F57C00', '#0288D1', '#8E24AA'],

  action: {
    hover:            'rgba(91,84,232,0.07)',
    selected:         'rgba(91,84,232,0.12)',
    hoverOpacity:      0.07,
    selectedOpacity:   0.12,
    disabledOpacity:   0.36,
    focusOpacity:      0.12,
    activatedOpacity:  0.20,
  },
} as const;

// ─── Design Tokens ────────────────────────────────────────────────────────────

export function getDesignTokens(mode: PaletteMode): ThemeOptions {
  const t = mode === 'dark' ? DARK : LIGHT;

  return {
    palette: {
      mode,
      primary:   t.primary,
      secondary: t.secondary,
      success:   t.success,
      error:     t.error,
      warning:   t.warning,
      info:      t.info,

      background: { default: t.bg.default, paper: t.bg.paper },
      text:    t.text,
      divider: t.divider,

      action: {
        hover:            t.action.hover,
        selected:         t.action.selected,
        hoverOpacity:     t.action.hoverOpacity,
        selectedOpacity:  t.action.selectedOpacity,
        disabledOpacity:  t.action.disabledOpacity,
        focusOpacity:     t.action.focusOpacity,
        activatedOpacity: t.action.activatedOpacity,
      },

      // ── Custom tokens ────────────────────────────────────────────────────
      sidebar:    t.sidebar,
      header:     t.header,
      cardBorder: t.border.default,

      border: {
        subtle:  t.border.subtle,
        default: t.border.default,
        strong:  t.border.strong,
        focus:   t.primary.main,
      },

      surface: {
        default: t.surface.default,
        raised:  t.surface.raised,
        overlay: t.surface.overlay,
      },

      chartColors: [...t.chart],
    },

    // ─── Typography ───────────────────────────────────────────────────────────

    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica Neue", Arial, sans-serif',
      fontWeightMedium: 500,
      fontWeightBold:   700,

      h1: { fontSize: '2.5rem',   fontWeight: 700, lineHeight: 1.2,  letterSpacing: '-0.02em' },
      h2: { fontSize: '2rem',     fontWeight: 700, lineHeight: 1.25, letterSpacing: '-0.015em' },
      h3: { fontSize: '1.625rem', fontWeight: 600, lineHeight: 1.3,  letterSpacing: '-0.01em' },
      h4: { fontSize: '1.375rem', fontWeight: 600, lineHeight: 1.35 },
      h5: { fontSize: '1.125rem', fontWeight: 600, lineHeight: 1.4 },
      h6: { fontSize: '0.975rem', fontWeight: 600, lineHeight: 1.45 },

      subtitle1: { fontSize: '0.938rem', fontWeight: 500, lineHeight: 1.5 },
      subtitle2: { fontSize: '0.813rem', fontWeight: 500, lineHeight: 1.55 },
      body1:     { fontSize: '0.938rem', lineHeight: 1.6 },
      body2:     { fontSize: '0.813rem', lineHeight: 1.6 },

      caption:  { fontSize: '0.75rem',  lineHeight: 1.5, letterSpacing: '0.02em' },
      overline: { fontSize: '0.688rem', fontWeight: 600, lineHeight: 1.5, letterSpacing: '0.08em', textTransform: 'uppercase' },
      button:   { fontSize: '0.875rem', fontWeight: 600, textTransform: 'none', letterSpacing: '0.01em' },
    },

    // ─── Shape ────────────────────────────────────────────────────────────────

    shape: { borderRadius: 10 },

    // ─── Shadows ──────────────────────────────────────────────────────────────
    // Dark: deeper blacks for more dramatic elevation
    // Light: slate-tinted (not pure black) for softer, premium feel

    shadows: [
      'none',
      mode === 'dark' ? '0 1px 4px rgba(0,0,0,0.55)'   : '0 1px 4px rgba(17,24,39,0.07)',
      mode === 'dark' ? '0 2px 8px rgba(0,0,0,0.60)'   : '0 2px 8px rgba(17,24,39,0.09)',
      mode === 'dark' ? '0 4px 16px rgba(0,0,0,0.65)'  : '0 4px 16px rgba(17,24,39,0.10)',
      mode === 'dark' ? '0 6px 24px rgba(0,0,0,0.70)'  : '0 6px 24px rgba(17,24,39,0.12)',
      mode === 'dark' ? '0 8px 32px rgba(0,0,0,0.75)'  : '0 8px 32px rgba(17,24,39,0.14)',
      ...new Array(19).fill('none'),
    ] as ThemeOptions['shadows'],

    // ─── Component Overrides ──────────────────────────────────────────────────

    components: {

      // ── MuiCssBaseline ───────────────────────────────────────────────────
      MuiCssBaseline: {
        styleOverrides: {
          '*':   { boxSizing: 'border-box' },
          html:  { scrollBehavior: 'smooth' },
          body:  { backgroundColor: t.bg.default, color: t.text.primary, overflowX: 'hidden' },
          // Scrollbar uses border.default so it's consistent with UI borders
          '::-webkit-scrollbar':       { width: 6, height: 6 },
          '::-webkit-scrollbar-track': { background: t.bg.elevated },
          '::-webkit-scrollbar-thumb': {
            borderRadius: 8,
            background: t.border.default,
          },
          '::-webkit-scrollbar-thumb:hover': {
            background: t.border.strong,
          },
        },
      },

      // ── MuiButton ────────────────────────────────────────────────────────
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
              borderColor: t.border.default,
              '&:hover': {
                borderColor: theme.palette.primary.main,
                backgroundColor: alpha(theme.palette.primary.main, 0.06),
              },
            }),
          }),
          sizeSmall:  { padding: '5px 14px',  fontSize: '0.8125rem' },
          sizeMedium: { padding: '8px 20px' },
          sizeLarge:  { padding: '11px 28px', fontSize: '0.9375rem' },
        },
      },

      // ── MuiIconButton ─────────────────────────────────────────────────────
      MuiIconButton: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: 8,
            transition: 'all 0.2s ease',
            '&:hover': { backgroundColor: alpha(theme.palette.primary.main, 0.08) },
          }),
        },
      },

      // ── MuiCard ──────────────────────────────────────────────────────────
      // Idle: border.default — clearly visible card boundary
      // Hover: border.strong — card lifts with brighter border
      MuiCard: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            borderRadius: 14,
            border: `1px solid ${t.border.default}`,
            background: t.bg.paper,
            transition: 'box-shadow 0.2s ease, border-color 0.2s ease',
            '&:hover': { borderColor: t.border.strong },
          },
        },
      },

      // ── MuiCardContent ────────────────────────────────────────────────────
      MuiCardContent: {
        styleOverrides: {
          root: { padding: 20, '&:last-child': { paddingBottom: 20 } },
        },
      },

      // ── MuiPaper ─────────────────────────────────────────────────────────
      // Default border: border.default. Elevation adds shadow.
      MuiPaper: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            border: `1px solid ${t.border.default}`,
            background: t.bg.paper,
          },
          elevation1: {
            boxShadow: mode === 'dark'
              ? '0 2px 12px rgba(0,0,0,0.55)'
              : '0 2px 12px rgba(17,24,39,0.09)',
          },
        },
      },

      // ── MuiAppBar ────────────────────────────────────────────────────────
      // Glass effect: bg.default at 80 % + blur. Border: border.default.
      MuiAppBar: {
        defaultProps: { elevation: 0, color: 'transparent' },
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            backgroundColor: t.header,
            borderBottom: `1px solid ${t.border.default}`,
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
          },
        },
      },

      // ── MuiDrawer ────────────────────────────────────────────────────────
      MuiDrawer: {
        styleOverrides: {
          paper: {
            backgroundImage: 'none',
            backgroundColor: t.sidebar,
            borderRight: `1px solid ${t.border.subtle}`,
          },
        },
      },

      // ── MuiOutlinedInput ─────────────────────────────────────────────────
      // Idle: border.default. Hover: border.strong. Focus: border.focus.
      MuiOutlinedInput: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: 8,
            backgroundColor: mode === 'dark' ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.02)',
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: t.border.default,
              transition: 'border-color 0.2s ease',
            },
            '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: t.border.strong },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: theme.palette.primary.main,
              borderWidth: 1.5,
            },
          }),
          input: { padding: '10px 14px', fontSize: '0.9rem' },
        },
      },

      MuiInputLabel: {
        styleOverrides: { root: { fontSize: '0.875rem' } },
      },

      // ── MuiTable ─────────────────────────────────────────────────────────
      MuiTable: {
        styleOverrides: { root: { borderCollapse: 'separate', borderSpacing: 0 } },
      },

      MuiTableHead: {
        styleOverrides: {
          root: {
            '& .MuiTableCell-head': {
              backgroundColor: t.bg.elevated,
              color: t.text.secondary,
              fontWeight: 600,
              fontSize: '0.75rem',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              borderBottom: `1px solid ${t.border.default}`,
            },
          },
        },
      },

      MuiTableRow: {
        styleOverrides: {
          root: ({ theme }) => ({
            transition: 'background-color 0.15s ease',
            '&:hover': { backgroundColor: alpha(theme.palette.primary.main, 0.05) },
            '&:last-child td': { borderBottom: 0 },
          }),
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

      // ── MuiChip ──────────────────────────────────────────────────────────
      MuiChip: {
        styleOverrides: {
          root: ({ ownerState, theme }) => ({
            borderRadius: 6,
            fontWeight: 600,
            fontSize: '0.75rem',
            height: 26,
            ...(ownerState.color === 'success' && ownerState.variant === 'filled' && {
              backgroundColor: alpha(theme.palette.success.main, 0.14),
              color: theme.palette.success.main,
            }),
            ...(ownerState.color === 'error' && ownerState.variant === 'filled' && {
              backgroundColor: alpha(theme.palette.error.main, 0.14),
              color: theme.palette.error.main,
            }),
            ...(ownerState.color === 'warning' && ownerState.variant === 'filled' && {
              backgroundColor: alpha(theme.palette.warning.main, 0.14),
              color: theme.palette.warning.main,
            }),
            ...(ownerState.color === 'info' && ownerState.variant === 'filled' && {
              backgroundColor: alpha(theme.palette.info.main, 0.14),
              color: theme.palette.info.main,
            }),
          }),
        },
      },

      // ── MuiTooltip ───────────────────────────────────────────────────────
      // Uses surface.overlay as bg so it feels like a floating layer
      MuiTooltip: {
        defaultProps: { arrow: true },
        styleOverrides: {
          tooltip: {
            backgroundColor: mode === 'dark' ? t.surface.overlay : '#1A202C',
            color: mode === 'dark' ? t.text.primary : '#F7FAFC',
            fontSize: '0.75rem',
            fontWeight: 500,
            borderRadius: 6,
            padding: '6px 10px',
            border: `1px solid ${t.border.default}`,
            boxShadow: mode === 'dark'
              ? '0 4px 16px rgba(0,0,0,0.55)'
              : '0 4px 16px rgba(17,24,39,0.14)',
          },
          arrow: {
            color: mode === 'dark' ? t.surface.overlay : '#1A202C',
          },
        },
      },

      // ── MuiDivider ───────────────────────────────────────────────────────
      // border.subtle — clearly present but not distracting
      MuiDivider: {
        styleOverrides: {
          root: { borderColor: t.border.subtle },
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
            '&:hover': { backgroundColor: alpha(theme.palette.primary.main, 0.08) },
            '&.Mui-selected': {
              backgroundColor: alpha(theme.palette.primary.main, 0.14),
              color: theme.palette.primary.main,
              '&:hover': { backgroundColor: alpha(theme.palette.primary.main, 0.20) },
              '& .MuiListItemIcon-root': { color: theme.palette.primary.main },
            },
          }),
        },
      },

      MuiListItemIcon: {
        styleOverrides: { root: { minWidth: 38, color: t.text.secondary } },
      },

      // ── MuiAvatar ────────────────────────────────────────────────────────
      MuiAvatar: {
        styleOverrides: {
          root: ({ theme }) => ({
            backgroundColor: alpha(theme.palette.primary.main, 0.15),
            color: theme.palette.primary.main,
            fontWeight: 600,
          }),
        },
      },

      // ── MuiDialog ────────────────────────────────────────────────────────
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: 14,
            border: `1px solid ${t.border.default}`,
            backgroundImage: 'none',
            backgroundColor: t.surface.overlay,
          },
        },
      },

      // ── MuiMenu ──────────────────────────────────────────────────────────
      // Menu floats above all other surfaces → use surface.overlay
      // border.default gives it clear edge definition
      MuiMenu: {
        styleOverrides: {
          paper: {
            borderRadius: 10,
            border: `1px solid ${t.border.default}`,
            backgroundImage: 'none',
            backgroundColor: t.surface.overlay,
            boxShadow: mode === 'dark'
              ? '0 8px 32px rgba(0,0,0,0.70), 0 2px 8px rgba(0,0,0,0.45)'
              : '0 8px 32px rgba(17,24,39,0.14), 0 2px 8px rgba(17,24,39,0.07)',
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
            '&:hover': { backgroundColor: alpha(theme.palette.primary.main, 0.08) },
          }),
        },
      },

      // ── MuiLinearProgress ─────────────────────────────────────────────────
      MuiLinearProgress: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            height: 6,
            backgroundColor: t.border.subtle,
          },
          bar: { borderRadius: 8 },
        },
      },

      // ── MuiSkeleton ──────────────────────────────────────────────────────
      // Uses border.subtle — consistent with divider tone
      MuiSkeleton: {
        defaultProps: { animation: 'wave' },
        styleOverrides: {
          root: { backgroundColor: t.border.subtle },
        },
      },

      // ── MuiBadge ─────────────────────────────────────────────────────────
      MuiBadge: {
        styleOverrides: {
          badge: { fontWeight: 700, fontSize: '0.65rem' },
        },
      },

      // ── MuiSwitch ────────────────────────────────────────────────────────
      MuiSwitch: {
        styleOverrides: {
          root:  { padding: 8 },
          track: {
            borderRadius: 12,
            backgroundColor: t.border.strong,
          },
          thumb: { boxShadow: '0 1px 4px rgba(0,0,0,0.30)' },
        },
      },

      // ── MuiTabs ──────────────────────────────────────────────────────────
      MuiTabs: {
        styleOverrides: {
          root: {
            borderBottom: `1px solid ${t.border.subtle}`,
          },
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
            '&.Mui-selected': { color: theme.palette.primary.main, fontWeight: 600 },
          }),
        },
      },

      // ── MuiAlert ─────────────────────────────────────────────────────────
      MuiAlert: {
        styleOverrides: {
          root: ({ ownerState, theme }) => ({
            borderRadius: 10,
            fontSize: '0.875rem',
            ...(ownerState.variant === 'standard' && ownerState.color === 'success' && {
              backgroundColor: alpha(theme.palette.success.main, 0.10),
              border: `1px solid ${alpha(theme.palette.success.main, 0.28)}`,
            }),
            ...(ownerState.variant === 'standard' && ownerState.color === 'error' && {
              backgroundColor: alpha(theme.palette.error.main, 0.10),
              border: `1px solid ${alpha(theme.palette.error.main, 0.28)}`,
            }),
            ...(ownerState.variant === 'standard' && ownerState.color === 'warning' && {
              backgroundColor: alpha(theme.palette.warning.main, 0.10),
              border: `1px solid ${alpha(theme.palette.warning.main, 0.28)}`,
            }),
            ...(ownerState.variant === 'standard' && ownerState.color === 'info' && {
              backgroundColor: alpha(theme.palette.info.main, 0.10),
              border: `1px solid ${alpha(theme.palette.info.main, 0.28)}`,
            }),
          }),
        },
      },

      // ── MuiPopover ────────────────────────────────────────────────────────
      MuiPopover: {
        styleOverrides: {
          paper: {
            border: `1px solid ${t.border.default}`,
            backgroundImage: 'none',
            backgroundColor: t.surface.overlay,
            boxShadow: mode === 'dark'
              ? '0 8px 32px rgba(0,0,0,0.70)'
              : '0 8px 32px rgba(17,24,39,0.14)',
          },
        },
      },
    },
  };
}

// ─── Default Export ───────────────────────────────────────────────────────────

const theme = createTheme(getDesignTokens('dark'));

export default theme;
