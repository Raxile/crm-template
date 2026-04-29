'use client';

import AddIcon from '@mui/icons-material/Add';
import {
  Box,
  Button,
  Chip,
  Divider,
  InputAdornment,
  MenuItem,
  Stack,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import Link from 'next/link';
import React, { useMemo, useState } from 'react';
import CommonTable from '@/components/ui/common-table';
import type { TableAction, TableColumn, RowData } from '@/components/ui/common-table/types';
import type { EmailTemplate } from '../../types';

const DUMMY_EMAIL_TEMPLATES: EmailTemplate[] = [
  {
    id: 1,
    name: 'Welcome Email',
    type: 'email',
    category: 'welcome',
    isActive: true,
    isPrimary: true,
    createdAt: '2025-01-10T09:00:00Z',
    eventType: 'WELCOME',
    fromEmail: 'noreply@platform.com',
    fromName: 'CRM Platform',
    subject: { en: 'Welcome to the platform, {{player.firstName}}!' },
    htmlContent: { en: '<h1>Welcome!</h1>' },
  },
  {
    id: 2,
    name: 'Email Verification',
    type: 'email',
    category: 'first_deposit',
    isActive: true,
    isPrimary: false,
    createdAt: '2025-01-12T10:30:00Z',
    eventType: 'EMAIL_VERIFICATION',
    fromEmail: 'verify@platform.com',
    fromName: 'Platform Security',
    subject: { en: 'Verify your email address' },
    htmlContent: { en: '<p>Click the link to verify.</p>' },
  },
  {
    id: 3,
    name: 'Password Reset',
    type: 'email',
    category: 'retention',
    isActive: true,
    isPrimary: false,
    createdAt: '2025-02-01T08:00:00Z',
    eventType: 'PASSWORD_RESET',
    fromEmail: 'security@platform.com',
    fromName: 'Platform Security',
    subject: { en: 'Reset your password', fr: 'Réinitialisez votre mot de passe' },
    htmlContent: { en: '<p>Reset password link.</p>' },
  },
  {
    id: 4,
    name: 'Withdrawal Approved',
    type: 'email',
    category: 'winning_players',
    isActive: false,
    isPrimary: false,
    createdAt: '2025-02-15T11:00:00Z',
    eventType: 'WITHDRAWAL_APPROVED',
    fromEmail: 'finance@platform.com',
    fromName: 'Finance Team',
    subject: { en: 'Your withdrawal has been approved' },
    htmlContent: { en: '<p>Your withdrawal is on the way.</p>' },
  },
  {
    id: 5,
    name: 'Deposit Confirmed',
    type: 'email',
    category: 'first_deposit',
    isActive: true,
    isPrimary: false,
    createdAt: '2025-03-01T09:00:00Z',
    eventType: 'DEPOSIT_APPROVED',
    fromEmail: 'finance@platform.com',
    fromName: 'Finance Team',
    subject: { en: 'Deposit confirmed — start playing!' },
    htmlContent: { en: '<p>Your deposit is confirmed.</p>' },
  },
  {
    id: 6,
    name: 'Summer Promo Blast',
    type: 'email',
    category: 'bonus_code',
    isActive: true,
    isPrimary: false,
    createdAt: '2025-04-05T14:00:00Z',
    eventType: 'CAMPAIGN_TEMPLATE',
    fromEmail: 'promo@platform.com',
    fromName: 'Promotions',
    subject: { en: '{{player.firstName}}, claim your {{bonus.name}} now!' },
    htmlContent: { en: '<h1>Summer Bonus!</h1><p>Use code {{bonus.code}}</p>' },
  },
];

const COLUMNS: TableColumn[] = [
  { key: 'id', header: 'ID', type: 'text' },
  { key: 'name', header: 'Template Name', type: 'text', maxWidth: 200 },
  { key: 'eventType', header: 'Event Type', type: 'chip', getColor: () => 'primary' },
  {
    key: 'subject',
    header: 'Subject (EN)',
    type: 'text',
    maxWidth: 220,
    getValue: (v) => (v as Record<string, string>)['en'] ?? '—',
  },
  {
    key: 'isPrimary',
    header: 'Primary',
    type: 'chip',
    getValue: (v) => (v ? 'Yes' : 'No'),
    getColor: (v) => (v ? 'success' : 'default'),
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
const ALL_PRIMARY = ['All', 'Primary', 'Non-primary'] as const;

const EmailTemplates: React.FC = () => {
  const theme = useTheme();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Inactive'>('All');
  const [primaryFilter, setPrimaryFilter] = useState<'All' | 'Primary' | 'Non-primary'>('All');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return DUMMY_EMAIL_TEMPLATES.filter((t) => {
      const matchesSearch =
        !q || t.name.toLowerCase().includes(q) || t.eventType.toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === 'All' ||
        (statusFilter === 'Active' && t.isActive) ||
        (statusFilter === 'Inactive' && !t.isActive);
      const matchesPrimary =
        primaryFilter === 'All' ||
        (primaryFilter === 'Primary' && t.isPrimary) ||
        (primaryFilter === 'Non-primary' && !t.isPrimary);
      return matchesSearch && matchesStatus && matchesPrimary;
    });
  }, [search, statusFilter, primaryFilter]);

  const paginatedData = useMemo(
    () =>
      filtered.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage) as unknown as RowData[],
    [filtered, page, rowsPerPage],
  );

  return (
    <Box>
      {/* Toolbar */}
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
          placeholder="Search email templates…"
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

        <Stack direction="row" spacing={0.75} sx={{ flexWrap: 'wrap' }}>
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

        <Divider orientation="vertical" flexItem />

        <TextField
          select
          size="small"
          label="Primary"
          value={primaryFilter}
          onChange={(e) => {
            setPrimaryFilter(e.target.value as typeof primaryFilter);
            setPage(0);
          }}
          sx={{ width: 140 }}
        >
          {ALL_PRIMARY.map((p) => (
            <MenuItem key={p} value={p}>
              {p}
            </MenuItem>
          ))}
        </TextField>

        <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="caption" color="text.secondary">
            {filtered.length} result{filtered.length !== 1 ? 's' : ''}
          </Typography>
          <Link href="/template-management/email/create">
            <Button variant="contained" startIcon={<AddIcon />} size="small">
              New Email Template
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
        minWidth="1000px"
        tableId="email-templates-listing"
        noCard
      />
    </Box>
  );
};

export default EmailTemplates;
