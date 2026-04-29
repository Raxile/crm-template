'use client';

import { useState } from 'react';
import {
  Alert,
  Badge,
  Box,
  Button,
  Chip,
  Collapse,
  Stack,
  Typography,
  alpha,
  useTheme,
} from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';
import TuneIcon from '@mui/icons-material/Tune';
import { FilterPanel } from '@/components/ui/filter-panel';
import type { FilterFieldConfig, FilterState } from '@/components/ui/filter-panel';
import DemoSection from '../_shared/DemoSection';

// ─── Filter config ─────────────────────────────────────────────────────────────

const FILTER_CONFIG: FilterFieldConfig[] = [
  {
    key: 'name',
    label: 'Player Name',
    type: 'text',
    placeholder: 'Search by name…',
  },
  {
    key: 'playerId',
    label: 'Player ID',
    type: 'text',
    placeholder: 'e.g. PLY-001',
  },
  {
    key: 'country',
    label: 'Country',
    type: 'select',
    options: [
      { value: 'us', label: 'United States' },
      { value: 'uk', label: 'United Kingdom' },
      { value: 'de', label: 'Germany' },
      { value: 'fr', label: 'France' },
      { value: 'jp', label: 'Japan' },
      { value: 'au', label: 'Australia' },
    ],
  },
  {
    key: 'tier',
    label: 'Player Tier',
    type: 'select',
    options: [
      { value: 'bronze', label: 'Bronze' },
      { value: 'silver', label: 'Silver' },
      { value: 'gold', label: 'Gold' },
      { value: 'platinum', label: 'Platinum' },
      { value: 'vip', label: 'VIP' },
    ],
  },
  {
    key: 'minDeposit',
    label: 'Min. Deposit (€)',
    type: 'number',
    placeholder: '0',
  },
  {
    key: 'maxDeposit',
    label: 'Max. Deposit (€)',
    type: 'number',
    placeholder: '10000',
  },
  {
    key: 'registeredFrom',
    label: 'Registered From',
    type: 'date',
  },
  {
    key: 'registeredTo',
    label: 'Registered To',
    type: 'date',
  },
  {
    key: 'status',
    label: 'Account Status',
    type: 'checkbox',
    options: [
      { value: 'active', label: 'Active' },
      { value: 'suspended', label: 'Suspended' },
      { value: 'closed', label: 'Closed' },
      { value: 'pending', label: 'Pending Verification' },
    ],
  },
];

// ─── Helpers ───────────────────────────────────────────────────────────────────

const EMPTY: FilterState = {};

function countActive(state: FilterState): number {
  return Object.values(state).filter((v) => {
    if (v === null || v === undefined || v === '') return false;
    if (Array.isArray(v)) return v.length > 0;
    return true;
  }).length;
}

function labelForKey(key: string): string {
  return FILTER_CONFIG.find((f) => f.key === key)?.label ?? key;
}

function formatValue(key: string, value: FilterState[string]): string {
  const config = FILTER_CONFIG.find((f) => f.key === key);
  if (Array.isArray(value)) {
    return value.map((v) => config?.options?.find((o) => o.value === v)?.label ?? v).join(', ');
  }
  if (config?.type === 'select' && typeof value === 'string') {
    return config.options?.find((o) => o.value === value)?.label ?? value;
  }
  if (config?.type === 'date' && typeof value === 'string') {
    return new Date(value).toLocaleDateString();
  }
  return String(value);
}

// ─── Demo ──────────────────────────────────────────────────────────────────────

export default function FilterPanelDemo() {
  const theme = useTheme();

  const [open, setOpen] = useState(false);
  const [filterState, setFilterState] = useState<FilterState>(EMPTY);
  const [lastAction, setLastAction] = useState<string | null>(null);

  const activeCount = countActive(filterState);
  const activeEntries = Object.entries(filterState).filter(([, v]) => {
    if (v === null || v === undefined || v === '') return false;
    if (Array.isArray(v)) return v.length > 0;
    return true;
  });

  const handleApply = (filters: FilterState) => {
    setFilterState(filters);
    setLastAction(`Applied ${countActive(filters)} filter(s)`);
  };

  const handleReset = () => {
    setFilterState(EMPTY);
    setLastAction('All filters reset');
  };

  return (
    <Box sx={{ maxWidth: 860, mx: 'auto', py: 5, px: 3 }}>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
        FilterPanel
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        Right-side drawer · All field types · Sticky header/footer · Apply / Reset / Close
      </Typography>

      {/* ── Trigger ── */}
      <DemoSection title="Open the panel">
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <Badge badgeContent={activeCount} color="primary" invisible={activeCount === 0}>
            <Button
              variant="contained"
              startIcon={<TuneIcon />}
              onClick={() => setOpen(true)}
              sx={{ fontWeight: 600 }}
            >
              Open Filters
            </Button>
          </Badge>

          {activeCount > 0 && (
            <Typography variant="body2" color="text.secondary">
              {activeCount} active filter{activeCount !== 1 ? 's' : ''}
            </Typography>
          )}
        </Stack>
      </DemoSection>

      {/* ── Active filters display ── */}
      <DemoSection title="Active filters">
        {activeEntries.length === 0 ? (
          <Typography variant="body2" color="text.disabled" sx={{ fontStyle: 'italic' }}>
            No filters applied yet.
          </Typography>
        ) : (
          <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
            {activeEntries.map(([key, value]) => (
              <Chip
                key={key}
                icon={<FilterListIcon sx={{ fontSize: '14px !important' }} />}
                label={
                  <Box component="span" sx={{ display: 'inline-flex', gap: 0.5 }}>
                    <Box component="span" sx={{ fontWeight: 600 }}>
                      {labelForKey(key)}:
                    </Box>
                    <Box component="span">{formatValue(key, value)}</Box>
                  </Box>
                }
                size="small"
                variant="outlined"
                color="primary"
                onDelete={() => {
                  const next = { ...filterState, [key]: null };
                  setFilterState(next);
                  setLastAction(`Removed "${labelForKey(key)}" filter`);
                }}
              />
            ))}
          </Stack>
        )}
      </DemoSection>

      {/* ── Last action feedback ── */}
      <Collapse in={!!lastAction} unmountOnExit>
        <Alert
          severity="success"
          onClose={() => setLastAction(null)}
          sx={{ mb: 3, borderRadius: 2 }}
        >
          {lastAction}
        </Alert>
      </Collapse>

      {/* ── Raw state inspector ── */}
      <DemoSection title="Current filterState (raw)" badge="Debug">
        <Box
          component="pre"
          sx={{
            m: 0,
            p: 2,
            borderRadius: 1.5,
            fontSize: '0.78rem',
            fontFamily: 'monospace',
            backgroundColor: alpha(
              theme.palette.mode === 'dark'
                ? theme.palette.common.white
                : theme.palette.common.black,
              0.04,
            ),
            overflowX: 'auto',
            color: 'text.primary',
          }}
        >
          {JSON.stringify(filterState, null, 2)}
        </Box>
      </DemoSection>

      {/* ── The actual panel ── */}
      <FilterPanel
        open={open}
        onClose={() => setOpen(false)}
        onApply={handleApply}
        onReset={handleReset}
        filterConfig={FILTER_CONFIG}
        filterState={filterState}
        setFilterState={setFilterState}
      />
    </Box>
  );
}
