import { useState, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import type { TableAction, RowData } from '@/components/ui/common-table/types';
import type { FilterState } from '@/components/ui/filter-panel/types';
import type { SegmentStatus } from '../types';
import { DUMMY_SEGMENTS, TYPE_LABEL_MAP } from '../constant/segments';

export interface SegmentStats {
  total: number;
  active: number;
  realTime: number;
  totalPlayers: number;
}

export interface UseSegmentReturn {
  page: number;
  rowsPerPage: number;
  search: string;
  statusFilter: SegmentStatus | 'All';
  filterState: FilterState;
  deleteRow: RowData | null;
  hiddenColumns: string[];
  sortKey: string;
  sortOrder: 'asc' | 'desc' | '';
  stats: SegmentStats;
  filtered: (typeof DUMMY_SEGMENTS)[number][];
  paginatedData: RowData[];
  setPage: (page: number) => void;
  setRowsPerPage: (rpp: number) => void;
  setSearch: (text: string) => void;
  setStatusFilter: (status: SegmentStatus | 'All') => void;
  setFilterState: (state: FilterState) => void;
  setHiddenColumns: (keys: string[]) => void;
  setDeleteRow: (row: RowData | null) => void;
  handleSortChange: (key: string) => void;
  handleSortApply: (key: string, order: 'asc' | 'desc' | '') => void;
  handleApplyFilters: (filters: FilterState) => void;
  handleResetFilters: () => void;
  handleActionClick: (action: TableAction, row: RowData) => void;
  handleDeleteConfirm: () => void;
  navigateToAdd: () => void;
  navigateToEdit: (id: string) => void;
}

const useSegment = (): UseSegmentReturn => {
  const router = useRouter();

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<SegmentStatus | 'All'>('All');
  const [filterState, setFilterState] = useState<FilterState>({});
  const [segments, setSegments] = useState(DUMMY_SEGMENTS);
  const [deleteRow, setDeleteRow] = useState<RowData | null>(null);
  const [hiddenColumns, setHiddenColumns] = useState<string[]>([]);
  const [sortKey, setSortKey] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | ''>('');

  const stats = useMemo<SegmentStats>(() => {
    const active = segments.filter((s) => s.status === 'Active');
    return {
      total: segments.length,
      active: active.length,
      realTime: segments.filter((s) => s.refreshType === 'Real-time').length,
      totalPlayers: active.reduce((sum, s) => sum + s.playerCount, 0),
    };
  }, [segments]);

  const filtered = useMemo(
    () =>
      segments.filter((s) => {
        const matchesStatus = statusFilter === 'All' || s.status === statusFilter;
        const q = search.toLowerCase();
        const matchesSearch =
          !q ||
          s.name.toLowerCase().includes(q) ||
          s.id.toLowerCase().includes(q) ||
          s.owner.toLowerCase().includes(q) ||
          TYPE_LABEL_MAP[s.segmentType].toLowerCase().includes(q);

        const f = filterState;
        const matchesOwner =
          !f.owner || s.owner.toLowerCase().includes(String(f.owner).toLowerCase());
        const matchesType =
          !Array.isArray(f.segmentType) ||
          f.segmentType.length === 0 ||
          f.segmentType.includes(s.segmentType);
        const matchesVertical = !f.productVertical || s.productVertical === f.productVertical;
        const matchesRefresh =
          !Array.isArray(f.refreshType) ||
          f.refreshType.length === 0 ||
          f.refreshType.includes(s.refreshType);
        const matchesCreatedFrom =
          !f.createdFrom || new Date(s.createdAt) >= new Date(String(f.createdFrom));
        const matchesCreatedTo =
          !f.createdTo || new Date(s.createdAt) <= new Date(String(f.createdTo));

        return (
          matchesStatus &&
          matchesSearch &&
          matchesOwner &&
          matchesType &&
          matchesVertical &&
          matchesRefresh &&
          matchesCreatedFrom &&
          matchesCreatedTo
        );
      }),
    [segments, search, statusFilter, filterState],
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
        setSortOrder('asc');
        setSortKey(key);
      } else {
        if (sortOrder === 'desc') {
          setSortOrder('');
          setSortKey('');
        } else setSortOrder('desc');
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

  const handleActionClick = useCallback(
    (action: TableAction, row: RowData) => {
      if (action.label === 'Delete') {
        setDeleteRow(row);
        return;
      }
      if (action.label === 'Edit') {
        router.push(`/segment-engine/edit/${String(row['id'])}`);
      }
    },
    [router],
  );

  const handleDeleteConfirm = useCallback(() => {
    if (deleteRow) {
      setSegments((prev) => prev.filter((s) => s.id !== deleteRow['id']));
    }
    setDeleteRow(null);
  }, [deleteRow]);

  const navigateToAdd = useCallback(() => router.push('/segment-engine/add'), [router]);

  const navigateToEdit = useCallback(
    (id: string) => router.push(`/segment-engine/edit/${id}`),
    [router],
  );

  return {
    page,
    rowsPerPage,
    search,
    statusFilter,
    filterState,
    deleteRow,
    hiddenColumns,
    sortKey,
    sortOrder,
    stats,
    filtered,
    paginatedData,
    setPage,
    setRowsPerPage,
    setSearch,
    setStatusFilter,
    setFilterState,
    setHiddenColumns,
    setDeleteRow,
    handleSortChange,
    handleSortApply,
    handleApplyFilters,
    handleResetFilters,
    handleActionClick,
    handleDeleteConfirm,
    navigateToAdd,
    navigateToEdit,
  };
};

export default useSegment;
