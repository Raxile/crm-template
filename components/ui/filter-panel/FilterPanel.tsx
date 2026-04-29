'use client';

import { useCallback, useMemo, useState } from 'react';
import { Box, Button, Chip, IconButton, Popover, Typography, alpha, useTheme } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import FilterListIcon from '@mui/icons-material/FilterList';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import FilterField from './FilterField';
import type { FilterPanelProps, FilterFieldConfig, FilterState, FilterValue } from './types';

// ─── Helpers ──────────────────────────────────────────────────────────────────

function countActive(state: FilterState): number {
  return Object.values(state).filter((v) => {
    if (v === null || v === undefined || v === '') return false;
    if (Array.isArray(v)) return v.length > 0;
    return true;
  }).length;
}

function buildEmptyState(keys: string[]): FilterState {
  const s: FilterState = {};
  keys.forEach((k) => {
    s[k] = null;
  });
  return s;
}

function hasChanges(a: FilterState, b: FilterState, keys: string[]): boolean {
  return keys.some((k) => JSON.stringify(a[k] ?? null) !== JSON.stringify(b[k] ?? null));
}

// ─── Inner content — mounts fresh each open, so useState init = current snapshot

interface ContentProps {
  filterConfig: FilterFieldConfig[];
  filterState: FilterState;
  setFilterState: (s: FilterState) => void;
  onApply: (s: FilterState) => void;
  onReset: () => void;
  onClose: () => void;
  isDark: boolean;
  grad: string;
  gradDark: string;
}

function FilterPanelContent({
  filterConfig,
  filterState,
  setFilterState,
  onApply,
  onReset,
  onClose,
  isDark,
  grad,
  gradDark,
}: Readonly<ContentProps>) {
  const theme = useTheme();
  const keys = useMemo(() => filterConfig.map((f) => f.key), [filterConfig]);

  // Initialized once at mount — Popover unmounts on close so this resets naturally
  const [tempState, setTempState] = useState<FilterState>(() => ({ ...filterState }));

  const updateField = useCallback((key: string, value: FilterValue) => {
    setTempState((prev) => ({ ...prev, [key]: value }));
  }, []);

  const activeCount = useMemo(() => countActive(tempState), [tempState]);
  const canApply = useMemo(
    () => hasChanges(tempState, filterState, keys),
    [tempState, filterState, keys],
  );

  const handleApply = useCallback(() => {
    setFilterState(tempState);
    onApply(tempState);
    onClose();
  }, [tempState, setFilterState, onApply, onClose]);

  const handleReset = useCallback(() => {
    const empty = buildEmptyState(keys);
    setTempState(empty);
    setFilterState(empty);
    onReset();
    onClose();
  }, [keys, setFilterState, onReset, onClose]);

  return (
    <>
      {/* ── Gradient accent bar ─────────────────────────────────────────── */}
      <Box sx={{ height: 3, background: grad, flexShrink: 0 }} />

      {/* ── Header ──────────────────────────────────────────────────────── */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 3,
          py: 2,
          flexShrink: 0,
          borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}`,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: '10px',
              background: grad,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <FilterListIcon sx={{ fontSize: 18, color: '#fff' }} />
          </Box>
          <Box>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, lineHeight: 1.2, letterSpacing: '-0.02em' }}
            >
              Filters
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1 }}>
              {filterConfig.length} fields available
            </Typography>
          </Box>
          {activeCount > 0 && (
            <Chip
              label={`${activeCount} active`}
              size="small"
              sx={{
                height: 22,
                fontSize: '0.7rem',
                fontWeight: 700,
                background: alpha(theme.palette.primary.main, 0.12),
                color: 'primary.main',
                border: `1px solid ${alpha(theme.palette.primary.main, 0.25)}`,
                '& .MuiChip-label': { px: 1 },
              }}
            />
          )}
        </Box>

        <IconButton
          onClick={onClose}
          size="small"
          aria-label="close filter panel"
          sx={{
            color: 'text.secondary',
            borderRadius: '8px',
            border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
            transition: 'all 0.18s ease',
            '&:hover': {
              color: 'text.primary',
              backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)',
              borderColor: isDark ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.18)',
            },
          }}
        >
          <CloseIcon sx={{ fontSize: 16 }} />
        </IconButton>
      </Box>

      {/* ── Scrollable body ─────────────────────────────────────────────── */}
      <Box
        sx={{
          flex: 1,
          overflowY: 'auto',
          p: 3,
          '&::-webkit-scrollbar': { width: 4 },
          '&::-webkit-scrollbar-track': { backgroundColor: 'transparent' },
          '&::-webkit-scrollbar-thumb': {
            borderRadius: 4,
            backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
          },
        }}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: 2,
            alignItems: 'start',
          }}
        >
          {filterConfig.map((field) => (
            <Box
              key={field.key}
              sx={{
                p: 1.75,
                borderRadius: '10px',
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}`,
                backgroundColor: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.015)',
                transition: 'border-color 0.18s ease, box-shadow 0.18s ease',
                '&:hover': {
                  borderColor: alpha(theme.palette.primary.main, 0.3),
                  boxShadow: `0 0 0 3px ${alpha(theme.palette.primary.main, 0.06)}`,
                },
              }}
            >
              <FilterField
                config={field}
                value={tempState[field.key] ?? null}
                onChange={(v) => updateField(field.key, v)}
              />
            </Box>
          ))}
        </Box>
      </Box>

      {/* ── Footer ──────────────────────────────────────────────────────── */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 3,
          py: 2,
          flexShrink: 0,
          borderTop: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}`,
          backgroundColor: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.015)',
          gap: 2,
        }}
      >
        <Button
          variant="outlined"
          startIcon={<RestartAltIcon />}
          onClick={handleReset}
          sx={{
            borderRadius: '8px',
            borderColor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)',
            color: 'text.secondary',
            fontWeight: 600,
            textTransform: 'none',
            transition: 'all 0.18s ease',
            '&:hover': {
              borderColor: theme.palette.error.main,
              color: theme.palette.error.main,
              backgroundColor: alpha(theme.palette.error.main, 0.06),
            },
          }}
        >
          Reset all
        </Button>

        <Button
          variant="contained"
          onClick={handleApply}
          disabled={!canApply}
          sx={{
            borderRadius: '8px',
            fontWeight: 700,
            textTransform: 'none',
            px: 3,
            background: canApply ? grad : undefined,
            boxShadow: canApply ? `0 4px 16px ${alpha(theme.palette.primary.main, 0.4)}` : 'none',
            transition: 'all 0.22s ease',
            '&:hover': {
              background: gradDark,
              boxShadow: `0 6px 24px ${alpha(theme.palette.primary.main, 0.5)}`,
              transform: 'translateY(-1px)',
            },
            '&:active': { transform: 'translateY(0)' },
            '&.Mui-disabled': {
              background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
              color: 'text.disabled',
              boxShadow: 'none',
            },
          }}
        >
          Apply Filters
        </Button>
      </Box>
    </>
  );
}

// ─── FilterPanel shell — only passes props, no state ─────────────────────────

export default function FilterPanel({
  open,
  onClose,
  onApply,
  onReset,
  filterConfig,
  filterState,
  setFilterState,
}: Readonly<FilterPanelProps>) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const grad = `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`;
  const gradDark = `linear-gradient(135deg, ${theme.palette.primary.dark}, ${theme.palette.secondary.dark})`;

  const w = globalThis.window;
  const centerPos = {
    top: w === undefined ? 400 : w.innerHeight / 2,
    left: w === undefined ? 700 : w.innerWidth / 2,
  };

  return (
    <Popover
      open={open}
      onClose={onClose}
      anchorReference="anchorPosition"
      anchorPosition={centerPos}
      transformOrigin={{ vertical: 'center', horizontal: 'center' }}
      slotProps={{
        paper: {
          elevation: 0,
          sx: {
            width: { xs: 'calc(100vw - 32px)', sm: 720, md: 840 },
            maxHeight: '88vh',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            borderRadius: '16px',
            border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.07)'}`,
            backgroundImage: 'none',
            backgroundColor: isDark ? '#1a1a2e' : '#fff',
            boxShadow: isDark
              ? '0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04)'
              : '0 32px 80px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.04)',
          },
        },
      }}
    >
      <FilterPanelContent
        filterConfig={filterConfig}
        filterState={filterState}
        setFilterState={setFilterState}
        onApply={onApply}
        onReset={onReset}
        onClose={onClose}
        isDark={isDark}
        grad={grad}
        gradDark={gradDark}
      />
    </Popover>
  );
}
