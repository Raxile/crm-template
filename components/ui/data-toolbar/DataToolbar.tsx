'use client';

import React, { useState, useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import {
  Box,
  Button,
  Checkbox,
  Divider,
  IconButton,
  ListItemText,
  MenuItem,
  MenuList,
  Popover,
  Stack,
  Tooltip,
  useTheme,
} from '@mui/material';
import {
  Add,
  FileDownloadOutlined,
  FilterList,
  MoreHoriz,
  RefreshOutlined,
  Sort,
  VisibilityOff,
} from '@mui/icons-material';
import ActionButton from './ActionButton';
import SearchInput from './SearchInput';
import SortPopover from './SortPopover';
import ToolbarPopover from './ToolbarPopover';
import { FILTER_OPTIONS } from './constant';
import type { DataToolbarProps, MoreAction } from './types/data-toolbar';

// ─── More actions (JSX icons kept here to avoid a .tsx constant file) ─────────

const MORE_ACTIONS: MoreAction[] = [
  { id: 'export', label: 'Export as CSV', icon: <FileDownloadOutlined fontSize="small" /> },
  { id: 'refresh', label: 'Refresh data', icon: <RefreshOutlined fontSize="small" /> },
];

// ─── Helper ───────────────────────────────────────────────────────────────────

function toggleItem(arr: string[], id: string): string[] {
  return arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id];
}

// ─── DataToolbar ──────────────────────────────────────────────────────────────

const DataToolbar: React.FC<DataToolbarProps> = ({
  onNewTicket,
  onSearch,
  columns = [],
  onHiddenColumnsChange,
  onSortChange,
}) => {
  const theme = useTheme();

  const [searchText, setSearchText] = useState('');
  const [activeFilters, setActiveFilters] = useState<string[]>(['status_active', 'priority_high']);
  const [hiddenColumns, setHiddenColumns] = useState<string[]>([]);
  const [appliedSortKey, setAppliedSortKey] = useState('');
  const [appliedSortOrder, setAppliedSortOrder] = useState<'asc' | 'desc' | ''>('');

  const [filterAnchor, setFilterAnchor] = useState<HTMLElement | null>(null);
  const [hideAnchor, setHideAnchor] = useState<HTMLElement | null>(null);
  const [sortAnchor, setSortAnchor] = useState<HTMLElement | null>(null);
  const [moreAnchor, setMoreAnchor] = useState<HTMLElement | null>(null);

  const sortableColumns = columns.filter((c) => c.isSortable);

  // Keep a stable ref so the effect below doesn't re-fire when the parent
  // re-renders and passes a new inline function reference for onSearch.
  const onSearchRef = useRef(onSearch);
  useLayoutEffect(() => {
    onSearchRef.current = onSearch;
  });

  useEffect(() => {
    onSearchRef.current?.(searchText);
  }, [searchText]); // intentionally omits onSearch — use ref above

  const toggleFilter = useCallback((id: string) => setActiveFilters((p) => toggleItem(p, id)), []);

  const toggleHide = useCallback(
    (key: string) => {
      setHiddenColumns((prev) => {
        const next = toggleItem(prev, key);
        onHiddenColumnsChange?.(next);
        return next;
      });
    },
    [onHiddenColumnsChange],
  );

  const itemSx = { borderRadius: 1, mx: 0.5, gap: 1, py: 0.75 };

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 0.5,
        px: 2,
        py: 1,
        borderBottom: `1px solid ${theme.palette.divider}`,
        backgroundColor: theme.palette.background.paper,
      }}
    >
      <Button
        variant="contained"
        size="small"
        startIcon={<Add />}
        onClick={onNewTicket}
        sx={{
          borderRadius: '8px',
          textTransform: 'none',
          fontWeight: 600,
          fontSize: '0.8125rem',
          px: 1.75,
          py: 0.75,
          flexShrink: 0,
          boxShadow: 'none',
          '&:hover': { boxShadow: 'none' },
        }}
      >
        New Ticket via form
      </Button>

      <Box sx={{ flex: 1 }} />

      <Stack direction="row" sx={{ alignItems: 'center', gap: 0.25 }}>
        <SearchInput value={searchText} onChange={setSearchText} />
        <Divider orientation="vertical" flexItem sx={{ mx: 0.5, my: 0.75 }} />
        <ActionButton
          icon={<FilterList sx={{ fontSize: 16 }} />}
          label="Filter"
          count={activeFilters.length}
          active={activeFilters.length > 0}
          onClick={(e) => setFilterAnchor(e.currentTarget)}
        />
        <ActionButton
          icon={<VisibilityOff sx={{ fontSize: 16 }} />}
          label="Hide"
          count={hiddenColumns.length}
          active={hiddenColumns.length > 0}
          onClick={(e) => setHideAnchor(e.currentTarget)}
        />
        <ActionButton
          icon={<Sort sx={{ fontSize: 16 }} />}
          label="Sort"
          count={appliedSortKey ? 1 : 0}
          active={!!appliedSortKey}
          onClick={(e) => setSortAnchor(e.currentTarget)}
        />
        <Divider orientation="vertical" flexItem sx={{ mx: 0.5, my: 0.75 }} />
        <Tooltip title="More options" arrow enterDelay={600}>
          <IconButton
            size="small"
            onClick={(e) => setMoreAnchor(e.currentTarget)}
            sx={{
              borderRadius: '8px',
              color: theme.palette.text.secondary,
              '&:hover': { backgroundColor: theme.palette.action.hover },
            }}
          >
            <MoreHoriz sx={{ fontSize: 18 }} />
          </IconButton>
        </Tooltip>
      </Stack>

      {/* Filter */}
      <ToolbarPopover
        anchorEl={filterAnchor}
        open={Boolean(filterAnchor)}
        onClose={() => setFilterAnchor(null)}
        title="Filter by"
        minWidth={250}
      >
        {FILTER_OPTIONS.map((opt) => (
          <MenuItem key={opt.id} onClick={() => toggleFilter(opt.id)} dense sx={itemSx}>
            <Checkbox
              size="small"
              checked={activeFilters.includes(opt.id)}
              sx={{ p: 0 }}
              disableRipple
            />
            <ListItemText
              primary={opt.label}
              secondary={opt.group}
              slotProps={{
                primary: { sx: { fontSize: '0.8125rem' } },
                secondary: { sx: { fontSize: '0.7rem' } },
              }}
            />
          </MenuItem>
        ))}
      </ToolbarPopover>

      {/* Hide fields */}
      <ToolbarPopover
        anchorEl={hideAnchor}
        open={Boolean(hideAnchor)}
        onClose={() => setHideAnchor(null)}
        title="Hide columns"
      >
        {columns.map((col) => {
          const hidden = hiddenColumns.includes(col.key);
          return (
            <MenuItem key={col.key} onClick={() => toggleHide(col.key)} dense sx={itemSx}>
              <Checkbox size="small" checked={!hidden} sx={{ p: 0 }} disableRipple />
              <ListItemText
                primary={col.header}
                slotProps={{
                  primary: {
                    sx: {
                      fontSize: '0.8125rem',
                      color: hidden ? theme.palette.text.disabled : 'inherit',
                      textDecoration: hidden ? 'line-through' : 'none',
                    },
                  },
                }}
              />
            </MenuItem>
          );
        })}
      </ToolbarPopover>

      {/* Sort */}
      <SortPopover
        anchorEl={sortAnchor}
        open={Boolean(sortAnchor)}
        onClose={() => setSortAnchor(null)}
        columns={sortableColumns}
        appliedKey={appliedSortKey}
        appliedOrder={appliedSortOrder}
        onSave={(key, order) => {
          setAppliedSortKey(key);
          setAppliedSortOrder(order);
          onSortChange?.(key, order);
        }}
        onReset={() => {
          setAppliedSortKey('');
          setAppliedSortOrder('');
          onSortChange?.('', '');
        }}
      />

      {/* More */}
      <Popover
        open={Boolean(moreAnchor)}
        anchorEl={moreAnchor}
        onClose={() => setMoreAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{
          paper: {
            elevation: 6,
            sx: {
              mt: 0.75,
              borderRadius: 2,
              minWidth: 200,
              border: `1px solid ${theme.palette.divider}`,
              py: 0.5,
            },
          },
        }}
      >
        <MenuList sx={{ py: 0.5 }}>
          {MORE_ACTIONS.map((action) => (
            <React.Fragment key={action.id}>
              {action.dividerBefore && <Divider sx={{ my: 0.5 }} />}
              <MenuItem
                dense
                onClick={() => setMoreAnchor(null)}
                sx={{ ...itemSx, fontSize: '0.8125rem' }}
              >
                <Box sx={{ color: theme.palette.text.secondary, display: 'flex' }}>
                  {action.icon}
                </Box>
                {action.label}
              </MenuItem>
            </React.Fragment>
          ))}
        </MenuList>
      </Popover>
    </Box>
  );
};

export default DataToolbar;
