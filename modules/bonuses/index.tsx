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

type BonusType = 'WELCOME' | 'DEPOSIT' | 'FREE_SPINS' | 'CASHBACK' | 'REFERRAL' | 'RELOAD' | 'VIP';
type BonusStatus = 'Active' | 'Draft' | 'Paused' | 'Expired' | 'Archived';

interface Bonus {
  id: string;
  displayName: string;
  bonusType: BonusType;
  status: BonusStatus;
  matchPercentage: number;
  maxCap: number;
  minDeposit: number;
  wagering: number;
  expiryDays: number;
  claimedCount: number;
  totalPayout: number;
  createdAt: string;
}

const DUMMY_BONUSES: Bonus[] = [
  {
    id: 'BON-001',
    displayName: 'Welcome 100% Match',
    bonusType: 'WELCOME',
    status: 'Active',
    matchPercentage: 100,
    maxCap: 500,
    minDeposit: 20,
    wagering: 35,
    expiryDays: 30,
    claimedCount: 4821,
    totalPayout: 241050,
    createdAt: '2025-01-10T08:00:00Z',
  },
  {
    id: 'BON-002',
    displayName: 'Friday Reload 50%',
    bonusType: 'RELOAD',
    status: 'Active',
    matchPercentage: 50,
    maxCap: 200,
    minDeposit: 10,
    wagering: 25,
    expiryDays: 7,
    claimedCount: 2134,
    totalPayout: 89400,
    createdAt: '2025-02-01T09:00:00Z',
  },
  {
    id: 'BON-003',
    displayName: '50 Free Spins — Starburst',
    bonusType: 'FREE_SPINS',
    status: 'Active',
    matchPercentage: 0,
    maxCap: 50,
    minDeposit: 15,
    wagering: 40,
    expiryDays: 14,
    claimedCount: 7650,
    totalPayout: 38250,
    createdAt: '2025-01-20T10:00:00Z',
  },
  {
    id: 'BON-004',
    displayName: '10% Weekly Cashback',
    bonusType: 'CASHBACK',
    status: 'Active',
    matchPercentage: 10,
    maxCap: 300,
    minDeposit: 0,
    wagering: 1,
    expiryDays: 7,
    claimedCount: 3210,
    totalPayout: 96300,
    createdAt: '2025-01-05T11:00:00Z',
  },
  {
    id: 'BON-005',
    displayName: 'Refer a Friend £25',
    bonusType: 'REFERRAL',
    status: 'Paused',
    matchPercentage: 0,
    maxCap: 25,
    minDeposit: 20,
    wagering: 20,
    expiryDays: 30,
    claimedCount: 890,
    totalPayout: 22250,
    createdAt: '2025-02-15T14:00:00Z',
  },
  {
    id: 'BON-006',
    displayName: '2nd Deposit 75% Match',
    bonusType: 'DEPOSIT',
    status: 'Active',
    matchPercentage: 75,
    maxCap: 300,
    minDeposit: 20,
    wagering: 30,
    expiryDays: 21,
    claimedCount: 1540,
    totalPayout: 115500,
    createdAt: '2025-03-01T08:30:00Z',
  },
  {
    id: 'BON-007',
    displayName: 'VIP Monthly Reward',
    bonusType: 'VIP',
    status: 'Active',
    matchPercentage: 150,
    maxCap: 1000,
    minDeposit: 100,
    wagering: 15,
    expiryDays: 30,
    claimedCount: 312,
    totalPayout: 312000,
    createdAt: '2025-01-01T00:00:00Z',
  },
  {
    id: 'BON-008',
    displayName: 'Spring Promo Draft',
    bonusType: 'DEPOSIT',
    status: 'Draft',
    matchPercentage: 60,
    maxCap: 250,
    minDeposit: 25,
    wagering: 30,
    expiryDays: 14,
    claimedCount: 0,
    totalPayout: 0,
    createdAt: '2025-04-10T13:00:00Z',
  },
  {
    id: 'BON-009',
    displayName: 'Christmas Free Spins',
    bonusType: 'FREE_SPINS',
    status: 'Expired',
    matchPercentage: 0,
    maxCap: 100,
    minDeposit: 10,
    wagering: 35,
    expiryDays: 10,
    claimedCount: 5200,
    totalPayout: 26000,
    createdAt: '2024-12-20T08:00:00Z',
  },
  {
    id: 'BON-010',
    displayName: 'Legacy Welcome Pack',
    bonusType: 'WELCOME',
    status: 'Archived',
    matchPercentage: 200,
    maxCap: 400,
    minDeposit: 20,
    wagering: 40,
    expiryDays: 30,
    claimedCount: 9100,
    totalPayout: 364000,
    createdAt: '2024-06-01T08:00:00Z',
  },
];

const STATUS_COLOR_MAP: Record<BonusStatus, 'success' | 'warning' | 'error' | 'default' | 'info'> =
  {
    Active: 'success',
    Draft: 'default',
    Paused: 'warning',
    Expired: 'error',
    Archived: 'info',
  };

const TYPE_LABEL_MAP: Record<BonusType, string> = {
  WELCOME: 'Welcome',
  DEPOSIT: 'Deposit',
  FREE_SPINS: 'Free Spins',
  CASHBACK: 'Cashback',
  REFERRAL: 'Referral',
  RELOAD: 'Reload',
  VIP: 'VIP',
};

const TYPE_COLOR_MAP: Record<BonusType, string> = {
  WELCOME: 'success',
  DEPOSIT: 'primary',
  FREE_SPINS: 'secondary',
  CASHBACK: 'warning',
  REFERRAL: 'info',
  RELOAD: 'default',
  VIP: 'error',
};

const COLUMNS: TableColumn[] = [
  { key: 'id', header: 'Bonus ID', type: 'text', isCopy: true },
  { key: 'displayName', header: 'Bonus Name', type: 'text', maxWidth: 220, isSortable: true },
  {
    key: 'bonusType',
    header: 'Type',
    type: 'chip',
    isSortable: true,
    getValue: (v) => TYPE_LABEL_MAP[v as BonusType] ?? String(v),
    getColor: (v) => TYPE_COLOR_MAP[v as BonusType] ?? 'default',
  },
  {
    key: 'status',
    header: 'Status',
    type: 'chip',
    isSortable: true,
    getColor: (v) => STATUS_COLOR_MAP[v as BonusStatus] ?? 'default',
  },
  {
    key: 'matchPercentage',
    header: 'Match %',
    isSortable: true,
    getValue: (v) => (Number(v) > 0 ? `${v}%` : '—'),
  },
  { key: 'maxCap', header: 'Max Cap', type: 'currency', currencySymbol: '£', isSortable: true },
  {
    key: 'minDeposit',
    header: 'Min Deposit',
    type: 'currency',
    currencySymbol: '£',
    isSortable: true,
  },
  { key: 'wagering', header: 'Wagering', isSortable: true, getValue: (v) => `${v}x` },
  { key: 'expiryDays', header: 'Expiry', isSortable: true, getValue: (v) => `${v}d` },
  {
    key: 'claimedCount',
    header: 'Claimed',
    isSortable: true,
    getValue: (v) => Number(v).toLocaleString(),
  },
  {
    key: 'totalPayout',
    header: 'Total Payout',
    type: 'currency',
    currencySymbol: '£',
    isSortable: true,
  },
  { key: 'createdAt', header: 'Created', type: 'date', isSortable: true },
  { key: 'actions', header: 'Actions' },
];

const ACTIONS: TableAction[] = [
  { label: 'Edit', icon: 'ri-edit-line' },
  { label: 'Duplicate', icon: 'ri-file-copy-line' },
  { label: 'Pause', icon: 'ri-pause-circle-line' },
  { label: 'Delete', icon: 'ri-delete-bin-line' },
];

const ALL_STATUSES: (BonusStatus | 'All')[] = [
  'All',
  'Active',
  'Draft',
  'Paused',
  'Expired',
  'Archived',
];

const getStatusChipColor = (
  s: BonusStatus | 'All',
): 'primary' | 'success' | 'warning' | 'error' | 'default' | 'info' => {
  if (s === 'All') return 'primary';
  if (s === 'Active') return 'success';
  if (s === 'Paused') return 'warning';
  if (s === 'Expired') return 'error';
  if (s === 'Archived') return 'info';
  return 'default';
};

const BONUS_FILTER_CONFIG: FilterFieldConfig[] = [
  { key: 'displayName', label: 'Bonus Name', type: 'text', placeholder: 'Search by name…' },
  {
    key: 'bonusType',
    label: 'Bonus Type',
    type: 'checkbox',
    options: [
      { value: 'WELCOME', label: 'Welcome' },
      { value: 'DEPOSIT', label: 'Deposit' },
      { value: 'FREE_SPINS', label: 'Free Spins' },
      { value: 'CASHBACK', label: 'Cashback' },
      { value: 'REFERRAL', label: 'Referral' },
      { value: 'RELOAD', label: 'Reload' },
      { value: 'VIP', label: 'VIP' },
    ],
  },
  {
    key: 'wageringMax',
    label: 'Max Wagering',
    type: 'number',
    placeholder: 'e.g. 30',
  },
  { key: 'createdFrom', label: 'Created From', type: 'date' },
  { key: 'createdTo', label: 'Created To', type: 'date' },
];

interface StatCardProps {
  label: string;
  value: string | number;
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

const Bonuses = () => {
  const theme = useTheme();
  const router = useRouter();

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<BonusStatus | 'All'>('All');
  const [filterState, setFilterState] = useState<FilterState>({});
  const [hiddenColumns, setHiddenColumns] = useState<string[]>([]);
  const [sortKey, setSortKey] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | ''>('');
  const [bonuses, setBonuses] = useState(DUMMY_BONUSES);
  const [deleteRow, setDeleteRow] = useState<RowData | null>(null);

  const stats = useMemo(() => {
    const active = bonuses.filter((b) => b.status === 'Active');
    return {
      total: bonuses.length,
      active: active.length,
      totalPayout: active.reduce((s, b) => s + b.totalPayout, 0),
      totalClaimed: bonuses.reduce((s, b) => s + b.claimedCount, 0),
    };
  }, [bonuses]);

  const filtered = useMemo(
    () =>
      bonuses.filter((b) => {
        const matchesStatus = statusFilter === 'All' || b.status === statusFilter;
        const q = search.toLowerCase();
        const matchesSearch =
          !q ||
          b.displayName.toLowerCase().includes(q) ||
          b.id.toLowerCase().includes(q) ||
          TYPE_LABEL_MAP[b.bonusType].toLowerCase().includes(q);

        const f = filterState;
        const matchesName =
          !f.displayName ||
          b.displayName.toLowerCase().includes(String(f.displayName).toLowerCase());
        const matchesType =
          !Array.isArray(f.bonusType) ||
          f.bonusType.length === 0 ||
          f.bonusType.includes(b.bonusType);
        const matchesWagering = !f.wageringMax || b.wagering <= Number(f.wageringMax);
        const matchesCreatedFrom =
          !f.createdFrom || new Date(b.createdAt) >= new Date(String(f.createdFrom));
        const matchesCreatedTo =
          !f.createdTo || new Date(b.createdAt) <= new Date(String(f.createdTo));

        return (
          matchesStatus &&
          matchesSearch &&
          matchesName &&
          matchesType &&
          matchesWagering &&
          matchesCreatedFrom &&
          matchesCreatedTo
        );
      }),
    [bonuses, search, statusFilter, filterState],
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

  const navigateToAdd = useCallback(() => router.push('/bonuses/add'), [router]);

  const handleActionClick = useCallback((action: TableAction, row: RowData) => {
    if (action.label === 'Delete') {
      setDeleteRow(row);
    }
  }, []);

  const handleDeleteConfirm = useCallback(() => {
    if (deleteRow) {
      setBonuses((prev) => prev.filter((b) => b.id !== deleteRow['id']));
    }
    setDeleteRow(null);
  }, [deleteRow]);

  return (
    <>
      <PageHeader
        title="Bonuses"
        description="Create, manage, and track promotional bonuses to boost engagement and player retention."
      />

      {/* Stat cards */}
      <Box sx={{ px: { xs: 2, md: 3 }, mb: 3 }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <StatCard
            label="Total Bonuses"
            value={stats.total}
            color={theme.palette.primary.main}
            icon="ri-gift-line"
          />
          <StatCard
            label="Active"
            value={stats.active}
            color={theme.palette.success.main}
            icon="ri-checkbox-circle-line"
          />
          <StatCard
            label="Total Claimed"
            value={stats.totalClaimed.toLocaleString()}
            color={theme.palette.info.main}
            icon="ri-user-received-line"
          />
          <StatCard
            label="Active Payout"
            value={`£${(stats.totalPayout / 1000).toFixed(0)}k`}
            color={theme.palette.warning.main}
            icon="ri-money-pound-circle-line"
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
            filterConfig={BONUS_FILTER_CONFIG}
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
            minWidth="1400px"
            tableId="bonus-listing"
            noCard
            showTotalRow
            totalColumns={{
              claimedCount: 'sum',
              totalPayout: 'sum',
            }}
          />
        </Card>
      </Box>

      <DeleteModal
        open={!!deleteRow}
        onClose={() => setDeleteRow(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Bonus"
        {...(deleteRow?.['displayName'] ? { itemName: deleteRow['displayName'] as string } : {})}
      />
    </>
  );
};

export default Bonuses;
