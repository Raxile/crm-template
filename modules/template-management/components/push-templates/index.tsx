'use client';

import AddIcon from '@mui/icons-material/Add';
import {
  Box,
  Button,
  Chip,
  Divider,
  InputAdornment,
  Stack,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import Link from 'next/link';
import React, { useMemo, useState } from 'react';
import CommonTable from '@/components/ui/common-table';
import type { TableAction, TableColumn, RowData } from '@/components/ui/common-table/types';
import type { PushTemplate } from '../../types';

const DUMMY_PUSH_TEMPLATES: PushTemplate[] = [
  {
    id: 1,
    name: 'Daily Deal Alert',
    type: 'push',
    category: 'retention',
    isActive: true,
    isPrimary: true,
    createdAt: '2025-01-12T08:00:00Z',
    title: { en: '🎁 Daily Deal for {{player.firstName}}' },
    body: { en: 'Your exclusive offer expires today. Claim your {{bonus.name}} now!' },
    icon: '🎁',
    metadata: {
      color: '#1976d2',
      actionType: 'open_app',
      priority: 'high',
      ttl: 86400,
      sound: true,
      vibrate: true,
      badge: true,
      badgeCount: 1,
    },
  },
  {
    id: 2,
    name: 'New Game Announcement',
    type: 'push',
    category: 'new_provider',
    isActive: true,
    isPrimary: false,
    createdAt: '2025-02-05T10:30:00Z',
    title: { en: '🎮 New games just dropped!' },
    body: { en: 'Discover the latest slots from our newest provider. Play now!' },
    icon: '🎮',
    metadata: {
      color: '#388e3c',
      actionType: 'open_screen',
      priority: 'normal',
      ttl: 3600,
      sound: true,
      vibrate: false,
      badge: false,
      badgeCount: 0,
    },
  },
  {
    id: 3,
    name: 'VIP Reward Notification',
    type: 'push',
    category: 'winning_players',
    isActive: false,
    isPrimary: false,
    createdAt: '2025-03-10T14:00:00Z',
    title: { en: '⭐ VIP Reward Unlocked' },
    body: {
      en: 'Congrats {{player.firstName}}! Your VIP reward is ready to claim.',
      fr: 'Félicitations {{player.firstName}}! Votre récompense VIP est prête.',
    },
    icon: '⭐',
    metadata: {
      color: '#7b1fa2',
      actionType: 'open_screen',
      priority: 'high',
      ttl: 7200,
      sound: true,
      vibrate: true,
      badge: true,
      badgeCount: 1,
      clickAction: 'OPEN_VIP_SCREEN',
    },
  },
  {
    id: 4,
    name: 'Bonus Code Promo',
    type: 'push',
    category: 'bonus_code',
    isActive: true,
    isPrimary: false,
    createdAt: '2025-04-01T09:00:00Z',
    title: { en: '🔥 Exclusive bonus code inside' },
    body: { en: 'Use {{bonus.code}} to claim your {{bonus.name}}. Limited time!' },
    icon: '🔥',
    metadata: {
      color: '#f57c00',
      actionType: 'open_app',
      priority: 'high',
      ttl: 43200,
      sound: true,
      vibrate: true,
      badge: false,
      badgeCount: 0,
    },
  },
];

const COLUMNS: TableColumn[] = [
  { key: 'id', header: 'ID', type: 'text' },
  { key: 'name', header: 'Template Name', type: 'text', maxWidth: 200 },
  {
    key: 'title',
    header: 'Title (EN)',
    type: 'text',
    maxWidth: 200,
    getValue: (v) => (v as Record<string, string>)['en'] ?? '—',
  },
  {
    key: 'body',
    header: 'Body (EN)',
    type: 'text',
    maxWidth: 220,
    getValue: (v) => (v as Record<string, string>)['en'] ?? '—',
  },
  { key: 'category', header: 'Category', type: 'chip', getColor: () => 'secondary' },
  {
    key: 'isActive',
    header: 'Status',
    type: 'chip',
    getValue: (v) => (v ? 'Active' : 'Inactive'),
    getColor: (v) => (v ? 'success' : 'error'),
  },
  { key: 'createdAt', header: 'Created', type: 'date' },
  { key: 'actions', header: 'Actions' },
];

const ACTIONS: TableAction[] = [
  { label: 'Edit', icon: 'ri-edit-line' },
  { label: 'Delete', icon: 'ri-delete-bin-line' },
];

const ALL_STATUSES = ['All', 'Active', 'Inactive'] as const;

const PushTemplates: React.FC = () => {
  const theme = useTheme();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Inactive'>('All');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return DUMMY_PUSH_TEMPLATES.filter((t) => {
      const matchesSearch =
        !q || t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === 'All' ||
        (statusFilter === 'Active' && t.isActive) ||
        (statusFilter === 'Inactive' && !t.isActive);
      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  const paginatedData = useMemo(
    () =>
      filtered.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage) as unknown as RowData[],
    [filtered, page, rowsPerPage],
  );

  return (
    <Box>
      <Box
        sx={{
          px: 2,
          py: 1.5,
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          flexWrap: 'wrap',
          borderBottom: `1px solid ${theme.palette.divider}`,
        }}
      >
        <TextField
          size="small"
          placeholder="Search push templates…"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(0);
          }}
          sx={{ width: 260 }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <i className="ri-search-line" style={{ color: theme.palette.text.disabled }} />
                </InputAdornment>
              ),
            },
          }}
        />

        <Divider orientation="vertical" flexItem />

        <Stack direction="row" spacing={0.75}>
          {ALL_STATUSES.map((s) => (
            <Chip
              key={s}
              label={s}
              size="small"
              onClick={() => {
                setStatusFilter(s);
                setPage(0);
              }}
              variant={statusFilter === s ? 'filled' : 'outlined'}
              color={s === 'Active' ? 'success' : s === 'Inactive' ? 'error' : 'primary'}
              sx={{ cursor: 'pointer', fontWeight: statusFilter === s ? 600 : 400 }}
            />
          ))}
        </Stack>

        <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="caption" color="text.secondary">
            {filtered.length} result{filtered.length !== 1 ? 's' : ''}
          </Typography>
          <Link href="/template-management/push/create">
            <Button variant="contained" startIcon={<AddIcon />} size="small">
              New Push Template
            </Button>
          </Link>
        </Box>
      </Box>

      <CommonTable
        columns={COLUMNS}
        data={paginatedData}
        actions={ACTIONS}
        onActionClick={(action) => {
          void action;
        }}
        page={page}
        rowsPerPage={rowsPerPage}
        totalRows={filtered.length}
        onPageChange={setPage}
        onRowsPerPageChange={(rpp) => {
          setRowsPerPage(rpp);
          setPage(0);
        }}
        stickyActions
        minWidth="1100px"
        tableId="push-templates-listing"
        noCard
      />
    </Box>
  );
};

export default PushTemplates;
