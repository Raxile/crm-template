import type { TableColumn, TableAction } from '@/components/ui/common-table/types';
import type { FilterFieldConfig } from '@/components/ui/filter-panel/types';
import type { Segment, SegmentType, SegmentStatus, RefreshType } from '../types';

export const DUMMY_SEGMENTS: Segment[] = [
  {
    id: 'SEG-001',
    name: 'High-Value Depositors',
    owner: 'Alice Martin',
    segmentType: 'rule_based',
    status: 'Active',
    productVertical: 'Casino',
    refreshType: 'Daily',
    playerCount: 14820,
    entryRate: 3.2,
    exitRate: 1.1,
    createdAt: '2025-01-10T08:00:00Z',
    lastRefreshed: '2025-04-20T02:00:00Z',
  },
  {
    id: 'SEG-002',
    name: 'Churn Risk — 30d Inactive',
    owner: 'Bob Chen',
    segmentType: 'ai_based',
    status: 'Active',
    productVertical: 'Sports',
    refreshType: 'Real-time',
    playerCount: 8430,
    entryRate: 5.7,
    exitRate: 2.4,
    createdAt: '2025-02-01T09:00:00Z',
    lastRefreshed: '2025-04-21T00:01:00Z',
  },
  {
    id: 'SEG-003',
    name: 'VIP Tier 3+',
    owner: 'Clara Díaz',
    segmentType: 'rule_based',
    status: 'Active',
    productVertical: 'Casino',
    refreshType: 'Daily',
    playerCount: 2150,
    entryRate: 0.8,
    exitRate: 0.3,
    createdAt: '2025-01-05T11:00:00Z',
    lastRefreshed: '2025-04-20T02:00:00Z',
  },
  {
    id: 'SEG-004',
    name: 'Live Bet Enthusiasts',
    owner: 'David Kim',
    segmentType: 'real_time',
    status: 'Active',
    productVertical: 'Sports',
    refreshType: 'Real-time',
    playerCount: 6780,
    entryRate: 12.4,
    exitRate: 10.1,
    createdAt: '2025-02-15T10:00:00Z',
    lastRefreshed: '2025-04-21T00:05:00Z',
  },
  {
    id: 'SEG-005',
    name: 'KYC Incomplete',
    owner: 'Eva Rossi',
    segmentType: 'rule_based',
    status: 'Active',
    productVertical: 'All',
    refreshType: 'Daily',
    playerCount: 3910,
    entryRate: 6.1,
    exitRate: 4.8,
    createdAt: '2025-03-01T08:00:00Z',
    lastRefreshed: '2025-04-20T02:00:00Z',
  },
  {
    id: 'SEG-006',
    name: 'LTV Prediction — Top 10%',
    owner: 'Felix Wang',
    segmentType: 'ai_based',
    status: 'Active',
    productVertical: 'Casino',
    refreshType: 'Weekly',
    playerCount: 5500,
    entryRate: 1.2,
    exitRate: 0.9,
    createdAt: '2025-01-20T09:00:00Z',
    lastRefreshed: '2025-04-14T02:00:00Z',
  },
  {
    id: 'SEG-007',
    name: 'New Registrations — 7d',
    owner: 'Grace Liu',
    segmentType: 'real_time',
    status: 'Active',
    productVertical: 'All',
    refreshType: 'Real-time',
    playerCount: 1240,
    entryRate: 18.3,
    exitRate: 16.4,
    createdAt: '2025-01-01T00:00:00Z',
    lastRefreshed: '2025-04-21T00:10:00Z',
  },
  {
    id: 'SEG-008',
    name: 'Bonus Abusers Watchlist',
    owner: 'Hiro Tanaka',
    segmentType: 'ai_based',
    status: 'Paused',
    productVertical: 'All',
    refreshType: 'Daily',
    playerCount: 870,
    entryRate: 0.4,
    exitRate: 0.2,
    createdAt: '2025-03-10T14:00:00Z',
    lastRefreshed: '2025-04-18T02:00:00Z',
  },
  {
    id: 'SEG-009',
    name: 'Q1 Promo Responders',
    owner: 'Alice Martin',
    segmentType: 'rule_based',
    status: 'Archived',
    productVertical: 'Sports',
    refreshType: 'Static',
    playerCount: 9200,
    entryRate: 0,
    exitRate: 0,
    createdAt: '2025-01-01T00:00:00Z',
    lastRefreshed: '2025-03-31T00:00:00Z',
  },
  {
    id: 'SEG-010',
    name: 'Weekend Warriors Draft',
    owner: 'Bob Chen',
    segmentType: 'rule_based',
    status: 'Draft',
    productVertical: 'Casino',
    refreshType: 'Weekly',
    playerCount: 0,
    entryRate: 0,
    exitRate: 0,
    createdAt: '2025-04-15T13:00:00Z',
    lastRefreshed: '2025-04-15T13:00:00Z',
  },
];

export const STATUS_COLOR_MAP: Record<SegmentStatus, 'success' | 'warning' | 'error' | 'default'> =
  {
    Active: 'success',
    Draft: 'default',
    Paused: 'warning',
    Archived: 'error',
  };

export const TYPE_LABEL_MAP: Record<SegmentType, string> = {
  rule_based: 'Rule-based',
  real_time: 'Real-time',
  ai_based: 'AI-based',
};

export const TYPE_COLOR_MAP: Record<SegmentType, string> = {
  rule_based: 'primary',
  real_time: 'success',
  ai_based: 'secondary',
};

export const REFRESH_COLOR_MAP: Record<RefreshType, string> = {
  Static: 'default',
  Daily: 'info',
  Weekly: 'warning',
  'Real-time': 'success',
};

export const COLUMNS: TableColumn[] = [
  { key: 'id', header: 'Segment ID', type: 'text', isCopy: true },
  { key: 'name', header: 'Segment Name', type: 'text', maxWidth: 240, isSortable: true },
  {
    key: 'segmentType',
    header: 'Type',
    type: 'chip',
    isSortable: true,
    getValue: (v) => TYPE_LABEL_MAP[v as SegmentType] ?? String(v),
    getColor: (v) => TYPE_COLOR_MAP[v as SegmentType] ?? 'default',
  },
  {
    key: 'status',
    header: 'Status',
    type: 'chip',
    isSortable: true,
    getColor: (v) => STATUS_COLOR_MAP[v as SegmentStatus] ?? 'default',
  },
  { key: 'owner', header: 'Owner', type: 'text', isSortable: true },
  { key: 'productVertical', header: 'Vertical', type: 'text', isSortable: true },
  {
    key: 'refreshType',
    header: 'Refresh',
    type: 'chip',
    isSortable: true,
    getColor: (v) => REFRESH_COLOR_MAP[v as RefreshType] ?? 'default',
  },
  {
    key: 'playerCount',
    header: 'Players',
    isSortable: true,
    getValue: (v) => Number(v).toLocaleString(),
  },
  {
    key: 'entryRate',
    header: 'Entry Rate',
    isSortable: true,
    getValue: (v) => (Number(v) > 0 ? `${v}%` : '—'),
  },
  {
    key: 'exitRate',
    header: 'Exit Rate',
    isSortable: true,
    getValue: (v) => (Number(v) > 0 ? `${v}%` : '—'),
  },
  { key: 'lastRefreshed', header: 'Last Refreshed', type: 'date', isSortable: true },
  { key: 'createdAt', header: 'Created', type: 'date', isSortable: true },
  { key: 'actions', header: 'Actions' },
];

export const ACTIONS: TableAction[] = [
  { label: 'View', icon: 'ri-eye-line', getHref: (row) => `/segment-engine/${row?.id}` },
  { label: 'Edit', icon: 'ri-edit-line', getHref: (row) => `/segment-engine/edit/${row?.id}` },
  {
    label: 'Duplicate',
    icon: 'ri-file-copy-line',
    getHref: (row) => `/segment-engine/add?copy=${row?.id}`,
  },
  { label: 'Delete', icon: 'ri-delete-bin-line' },
];

export const ALL_STATUSES: (SegmentStatus | 'All')[] = [
  'All',
  'Active',
  'Draft',
  'Paused',
  'Archived',
];

export const SEGMENT_FILTER_CONFIG: FilterFieldConfig[] = [
  {
    key: 'owner',
    label: 'Owner',
    type: 'text',
    placeholder: 'Search by owner…',
  },
  {
    key: 'segmentType',
    label: 'Type',
    type: 'checkbox',
    options: [
      { value: 'rule_based', label: 'Rule-based' },
      { value: 'ai_based', label: 'AI-based' },
      { value: 'real_time', label: 'Real-time' },
    ],
  },
  {
    key: 'productVertical',
    label: 'Product Vertical',
    type: 'select',
    options: [
      { value: 'Casino', label: 'Casino' },
      { value: 'Sports', label: 'Sports' },
      { value: 'All', label: 'All' },
    ],
  },
  {
    key: 'refreshType',
    label: 'Refresh Type',
    type: 'checkbox',
    options: [
      { value: 'Real-time', label: 'Real-time' },
      { value: 'Daily', label: 'Daily' },
      { value: 'Weekly', label: 'Weekly' },
      { value: 'Static', label: 'Static' },
    ],
  },
  {
    key: 'createdFrom',
    label: 'Created From',
    type: 'date',
  },
  {
    key: 'createdTo',
    label: 'Created To',
    type: 'date',
  },
];

export const getStatusChipColor = (
  s: SegmentStatus | 'All',
): 'primary' | 'success' | 'warning' | 'error' | 'default' => {
  if (s === 'All') return 'primary';
  if (s === 'Active') return 'success';
  if (s === 'Paused') return 'warning';
  if (s === 'Archived') return 'error';
  return 'default';
};
