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
import type { SmsTemplate } from '../../types';

const DUMMY_SMS_TEMPLATES: SmsTemplate[] = [
  {
    id: 1,
    name: 'Welcome SMS',
    type: 'sms',
    category: 'welcome',
    isActive: true,
    isPrimary: true,
    createdAt: '2025-01-10T09:00:00Z',
    message: { en: 'Welcome {{player.firstName}}! Your account is ready. Start playing now.' },
    maxLength: 160,
    unicode: false,
  },
  {
    id: 2,
    name: 'Verification Code',
    type: 'sms',
    category: 'first_deposit',
    isActive: true,
    isPrimary: false,
    createdAt: '2025-01-15T11:00:00Z',
    message: { en: 'Your verification code is {{code}}. Valid for 10 minutes.' },
    maxLength: 160,
    unicode: false,
  },
  {
    id: 3,
    name: 'Weekend Promo',
    type: 'sms',
    category: 'retention',
    isActive: true,
    isPrimary: false,
    createdAt: '2025-02-20T08:30:00Z',
    message: {
      en: '{{player.firstName}}, your {{bonus.name}} expires Sunday! Use code {{bonus.code}} now.',
    },
    maxLength: 160,
    unicode: false,
  },
  {
    id: 4,
    name: 'Withdrawal Confirmed',
    type: 'sms',
    category: 'winning_players',
    isActive: false,
    isPrimary: false,
    createdAt: '2025-03-05T14:00:00Z',
    message: {
      en: 'Your withdrawal of {{amount}} has been approved. Expected in 1-3 business days.',
    },
    maxLength: 160,
    unicode: false,
  },
  {
    id: 5,
    name: 'Bonus Code Alert (Unicode)',
    type: 'sms',
    category: 'bonus_code',
    isActive: true,
    isPrimary: false,
    createdAt: '2025-04-01T10:00:00Z',
    message: { en: '🎁 Exclusive offer! Use {{bonus.code}} for a {{bonus.name}}. Today only!' },
    maxLength: 70,
    unicode: true,
  },
];

const COLUMNS: TableColumn[] = [
  { key: 'id', header: 'ID', type: 'text' },
  { key: 'name', header: 'Template Name', type: 'text', maxWidth: 200 },
  {
    key: 'message',
    header: 'Message (EN)',
    type: 'text',
    maxWidth: 260,
    getValue: (v) => (v as Record<string, string>)['en'] ?? '—',
  },
  {
    key: 'category',
    header: 'Category',
    type: 'chip',
    getColor: () => 'secondary',
  },
  {
    key: 'unicode',
    header: 'Unicode',
    type: 'chip',
    getValue: (v) => (v ? 'Yes' : 'No'),
    getColor: (v) => (v ? 'info' : 'default'),
  },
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

const SmsTemplates: React.FC = () => {
  const theme = useTheme();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Inactive'>('All');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return DUMMY_SMS_TEMPLATES.filter((t) => {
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
          placeholder="Search SMS templates…"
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
          <Link href="/template-management/sms/create">
            <Button variant="contained" startIcon={<AddIcon />} size="small">
              New SMS Template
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
        minWidth="900px"
        tableId="sms-templates-listing"
        noCard
      />
    </Box>
  );
};

export default SmsTemplates;
