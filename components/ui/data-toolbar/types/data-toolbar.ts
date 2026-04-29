export interface FilterOption {
  id: string;
  label: string;
  group: string;
}

export interface SortOption {
  id: string;
  label: string;
}

export interface GroupByOption {
  id: string;
  label: string;
}

export interface PersonOption {
  id: string;
  name: string;
  initials: string;
  color: string;
}

export interface Field {
  id: string;
  label: string;
}

export interface MoreAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  dividerBefore?: boolean;
}

export interface ColumnOption {
  key: string;
  header: string;
  isSortable?: boolean;
}

import type { FilterFieldConfig, FilterState } from '../../filter-panel/types';

export interface DataToolbarProps {
  onNewTicket?: () => void;
  onSearch?: (text: string) => void;
  columns?: ColumnOption[];
  onHiddenColumnsChange?: (hiddenKeys: string[]) => void;
  sortKey?: string;
  sortOrder?: 'asc' | 'desc' | '';
  onSortChange?: (key: string, order: 'asc' | 'desc' | '') => void;
  filterConfig?: FilterFieldConfig[];
  filterState?: FilterState;
  setFilterState?: (state: FilterState) => void;
  onApplyFilters?: (filters: FilterState) => void;
  onResetFilters?: () => void;
}

export interface SortPopoverProps {
  anchorEl: HTMLElement | null;
  open: boolean;
  onClose: () => void;
  columns: ColumnOption[];
  appliedKey: string;
  appliedOrder: 'asc' | 'desc' | '';
  onSave: (key: string, order: 'asc' | 'desc' | '') => void;
  onReset: () => void;
}

export interface ActionButtonProps {
  icon: React.ReactNode;
  label: string;
  count?: number;
  active?: boolean;
  onClick: (e: React.MouseEvent<HTMLElement>) => void;
}

export interface SearchInputProps {
  value: string;
  onChange: (v: string) => void;
}

export interface ToolbarPopoverProps {
  anchorEl: HTMLElement | null;
  open: boolean;
  onClose: () => void;
  title: string;
  minWidth?: number;
  children: React.ReactNode;
}
