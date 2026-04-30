'use client';

import { useState, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import PageHeader from '@/components/layout/PageHeader';
import { Box, Card, CardContent, Chip, Stack, Typography, useTheme, alpha } from '@mui/material';
import CommonTable from '@/components/ui/common-table';
import DataToolbar from '@/components/ui/data-toolbar/DataToolbar';
import DeleteModal from '@/components/ui/Modal/DeleteModal';
import type { TableColumn, TableAction, RowData } from '@/components/ui/common-table/types';
import type { FilterState, FilterFieldConfig } from '@/components/ui/filter-panel/types';
import type { CampaignStatus, CampaignType } from './types';
import { DUMMY_CAMPAIGNS } from './constant/campaigns';

const STATUS_COLOR_MAP: Record<CampaignStatus, 'success' | 'warning' | 'error' | 'default'> = {
  Active: 'success',
  Draft: 'default',
  Paused: 'warning',
  Archived: 'error',
};

const TYPE_COLOR_MAP: Record<CampaignType, string> = {
  'One-shot broadcast': 'primary',
  'Drip sequence': 'secondary',
  'A/B test': 'info',
  Recurring: 'warning',
  'Triggered / event-based': 'error',
};

const COLUMNS: TableColumn[] = [
  { key: 'id', header: 'Campaign Id', type: 'text', isCopy: true },
  { key: 'campaignName', header: 'Campaign Name', type: 'text', maxWidth: 220, isSortable: true },
  {
    key: 'campaignType',
    header: 'Type',
    type: 'chip',
    isSortable: true,
    getColor: (value) => TYPE_COLOR_MAP[value as CampaignType] ?? 'default',
  },
  {
    key: 'status',
    header: 'Status',
    type: 'chip',
    isSortable: true,
    getColor: (value) => STATUS_COLOR_MAP[value as CampaignStatus] ?? 'default',
  },
  { key: 'owner', header: 'Owner', type: 'text', isSortable: true },
  { key: 'segment', header: 'Segment', type: 'text', maxWidth: 200, isSortable: true },
  { key: 'channels', header: 'Channels', type: 'text' },
  {
    key: 'sentCount',
    header: 'Sent',
    isSortable: true,
    getValue: (v) => Number(v).toLocaleString(),
  },
  { key: 'openRate', header: 'Open Rate', isSortable: true, getValue: (v) => `${v}%` },
  { key: 'createdAt', header: 'Created', type: 'date', isSortable: true },
  { key: 'scheduledAt', header: 'Scheduled', type: 'date', isSortable: true },
  { key: 'actions', header: 'Actions' },
];

const ACTIONS: TableAction[] = [
  { label: 'Edit', icon: 'ri-edit-line', getHref: (row) => `/campaign-engine/edit/${row?.id}` },
  {
    label: 'Duplicate',
    icon: 'ri-file-copy-line',
    getHref: (row) => `/campaign-engine/add?copy=${row?.id}`,
  },
  { label: 'Pause', icon: 'ri-pause-circle-line' },
  { label: 'Delete', icon: 'ri-delete-bin-line' },
];

const ALL_STATUSES: (CampaignStatus | 'All')[] = ['All', 'Active', 'Draft', 'Paused', 'Archived'];

const getStatusChipColor = (
  s: CampaignStatus | 'All',
): 'primary' | 'success' | 'warning' | 'error' | 'default' => {
  if (s === 'All') return 'primary';
  if (s === 'Active') return 'success';
  if (s === 'Paused') return 'warning';
  if (s === 'Archived') return 'error';
  return 'default';
};

const CAMPAIGN_FILTER_CONFIG: FilterFieldConfig[] = [
  { key: 'owner', label: 'Owner', type: 'text', placeholder: 'Search by owner…' },
  {
    key: 'campaignType',
    label: 'Campaign Type',
    type: 'checkbox',
    options: [
      { value: 'One-shot broadcast', label: 'One-shot broadcast' },
      { value: 'Drip sequence', label: 'Drip sequence' },
      { value: 'A/B test', label: 'A/B test' },
      { value: 'Recurring', label: 'Recurring' },
      { value: 'Triggered / event-based', label: 'Triggered / event-based' },
    ],
  },
  {
    key: 'channels',
    label: 'Channel',
    type: 'checkbox',
    options: [
      { value: 'Email', label: 'Email' },
      { value: 'SMS', label: 'SMS' },
      { value: 'Push', label: 'Push' },
    ],
  },
  { key: 'createdFrom', label: 'Created From', type: 'date' },
  { key: 'createdTo', label: 'Created To', type: 'date' },
];

interface StatCardProps {
  label: string;
  value: number;
  color: string;
  icon: string;
}

const StatCard = ({ label, value, color, icon }: StatCardProps) => (
  <Card
    sx={{
      flex: 1,
      border: `1px solid ${alpha(color, 0.2)}`,
      boxShadow: 'none',
      borderRadius: 2,
    }}
  >
    <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2, py: '14px !important' }}>
      <Box
        sx={{
          width: 44,
          height: 44,
          borderRadius: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: alpha(color, 0.12),
          color,
          flexShrink: 0,
          fontSize: 20,
        }}
      >
        <i className={icon} />
      </Box>
      <Box>
        <Typography variant="h5" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
          {value}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {label}
        </Typography>
      </Box>
    </CardContent>
  </Card>
);

const CampaignEngine = () => {
  const theme = useTheme();
  const router = useRouter();

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<CampaignStatus | 'All'>('All');
  const [filterState, setFilterState] = useState<FilterState>({});
  const [hiddenColumns, setHiddenColumns] = useState<string[]>([]);
  const [sortKey, setSortKey] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | ''>('');
  const [campaigns, setCampaigns] = useState(DUMMY_CAMPAIGNS);
  const [deleteRow, setDeleteRow] = useState<RowData | null>(null);

  const stats = useMemo(
    () => ({
      total: campaigns.length,
      active: campaigns.filter((c) => c.status === 'Active').length,
      paused: campaigns.filter((c) => c.status === 'Paused').length,
      draft: campaigns.filter((c) => c.status === 'Draft').length,
    }),
    [campaigns],
  );

  const filtered = useMemo(
    () =>
      campaigns.filter((c) => {
        const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
        const q = search.toLowerCase();
        const matchesSearch =
          !q ||
          c.campaignName.toLowerCase().includes(q) ||
          c.owner.toLowerCase().includes(q) ||
          c.segment.toLowerCase().includes(q);

        const f = filterState;
        const matchesOwner =
          !f.owner || c.owner.toLowerCase().includes(String(f.owner).toLowerCase());
        const matchesType =
          !Array.isArray(f.campaignType) ||
          f.campaignType.length === 0 ||
          f.campaignType.includes(c.campaignType);
        const matchesChannel =
          !Array.isArray(f.channels) ||
          f.channels.length === 0 ||
          f.channels.some((ch) => c.channels.includes(ch));
        const matchesCreatedFrom =
          !f.createdFrom || new Date(c.createdAt) >= new Date(String(f.createdFrom));
        const matchesCreatedTo =
          !f.createdTo || new Date(c.createdAt) <= new Date(String(f.createdTo));

        return (
          matchesStatus &&
          matchesSearch &&
          matchesOwner &&
          matchesType &&
          matchesChannel &&
          matchesCreatedFrom &&
          matchesCreatedTo
        );
      }),
    [campaigns, search, statusFilter, filterState],
  );

  const sorted = useMemo(() => {
    if (!sortKey || !sortOrder) return filtered;
    return [...filtered].sort((a, b) => {
      const av = a[sortKey as keyof typeof a];
      const bv = b[sortKey as keyof typeof b];
      const cmp =
        typeof av === 'number' && typeof bv === 'number'
          ? av - bv
          : String(av ?? '').localeCompare(String(bv ?? ''));
      return sortOrder === 'asc' ? cmp : -cmp;
    });
  }, [filtered, sortKey, sortOrder]);

  const paginatedData = useMemo(
    () =>
      sorted.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage) as unknown as RowData[],
    [sorted, page, rowsPerPage],
  );

  const handleSortChange = useCallback(
    (key: string) => {
      if (key !== sortKey) {
        setSortKey(key);
        setSortOrder('asc');
      } else if (sortOrder === 'asc') {
        setSortOrder('desc');
      } else {
        setSortKey('');
        setSortOrder('');
      }
    },
    [sortKey, sortOrder],
  );

  const handleSortApply = useCallback((key: string, order: 'asc' | 'desc' | '') => {
    setSortKey(key);
    setSortOrder(order);
  }, []);

  const handleApplyFilters = useCallback((filters: FilterState) => {
    setFilterState(filters);
    setPage(0);
  }, []);

  const handleResetFilters = useCallback(() => {
    setFilterState({});
    setPage(0);
  }, []);

  const navigateToAdd = useCallback(() => router.push('/campaign-engine/add'), [router]);

  const handleActionClick = useCallback(
    (action: TableAction, row: RowData) => {
      if (action.label === 'Delete') {
        setDeleteRow(row);
      } else if (action.label === 'Edit') {
        router.push(`/campaign-engine/edit/${String(row['id'])}`);
      } else if (action.label === 'Duplicate') {
        router.push(`/campaign-engine/add?copy=${String(row['id'])}`);
      }
    },
    [router],
  );

  const handleDeleteConfirm = useCallback(() => {
    if (deleteRow) {
      setCampaigns((prev) => prev.filter((c) => c.id !== deleteRow['id']));
    }
    setDeleteRow(null);
  }, [deleteRow]);

  return (
    <>
      <PageHeader
        title="Campaign Engine"
        description="Create and manage targeted campaigns across channels."
      />

      {/* Stat cards */}
      <Box sx={{ px: { xs: 2, md: 3 }, mb: 3 }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <StatCard
            label="Total Campaigns"
            value={stats.total}
            color={theme.palette.primary.main}
            icon="ri-megaphone-line"
          />
          <StatCard
            label="Active"
            value={stats.active}
            color={theme.palette.success.main}
            icon="ri-checkbox-circle-line"
          />
          <StatCard
            label="Paused"
            value={stats.paused}
            color={theme.palette.warning.main}
            icon="ri-pause-circle-line"
          />
          <StatCard
            label="Draft"
            value={stats.draft}
            color={theme.palette.text.disabled}
            icon="ri-draft-line"
          />
        </Stack>
      </Box>

      {/* Table card */}
      <Box sx={{ px: { xs: 2, md: 3 } }}>
        <Card
          sx={{
            borderRadius: 2,
            boxShadow: 'none',
            border: `1px solid ${theme.palette.divider}`,
            overflow: 'clip',
          }}
        >
          <DataToolbar
            onNewTicket={navigateToAdd}
            onSearch={(text) => {
              setSearch(text);
              setPage(0);
            }}
            columns={COLUMNS}
            onHiddenColumnsChange={setHiddenColumns}
            onSortChange={handleSortApply}
            sortKey={sortKey}
            sortOrder={sortOrder}
            filterConfig={CAMPAIGN_FILTER_CONFIG}
            filterState={filterState}
            setFilterState={setFilterState}
            onApplyFilters={handleApplyFilters}
            onResetFilters={handleResetFilters}
          />

          {/* Status filter + result count */}
          <Box
            sx={{
              px: 2,
              py: 1,
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              flexWrap: 'wrap',
              borderBottom: `1px solid ${theme.palette.divider}`,
            }}
          >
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
                  color={getStatusChipColor(s)}
                  sx={{ cursor: 'pointer', fontWeight: statusFilter === s ? 600 : 400 }}
                />
              ))}
            </Stack>
            <Box sx={{ ml: 'auto' }}>
              <Typography variant="caption" color="text.secondary">
                {filtered.length} result{filtered.length !== 1 ? 's' : ''}
              </Typography>
            </Box>
          </Box>

          <CommonTable
            columns={COLUMNS.filter((c) => !hiddenColumns.includes(c.key))}
            data={paginatedData}
            actions={ACTIONS}
            onActionClick={handleActionClick}
            page={page}
            rowsPerPage={rowsPerPage}
            totalRows={filtered.length}
            onPageChange={setPage}
            onRowsPerPageChange={(rpp) => {
              setRowsPerPage(rpp);
              setPage(0);
            }}
            sortKey={sortKey}
            sortOrder={sortOrder}
            onSortChange={handleSortChange}
            stickyActions
            minWidth="1300px"
            tableId="campaign-listing"
            noCard
            showTotalRow
            totalColumns={{
              sentCount: 'sum',
              openRate: (data) => {
                const rows = data.filter((r) => Number(r['openRate']) > 0);
                if (!rows.length) return '0%';
                const avg = rows.reduce((s, r) => s + Number(r['openRate']), 0) / rows.length;
                return `${avg.toFixed(1)}% avg`;
              },
            }}
          />
        </Card>
      </Box>

      <DeleteModal
        open={!!deleteRow}
        onClose={() => setDeleteRow(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Campaign"
        {...(deleteRow?.['campaignName'] ? { itemName: deleteRow['campaignName'] as string } : {})}
      />
    </>
  );
};

export default CampaignEngine;
