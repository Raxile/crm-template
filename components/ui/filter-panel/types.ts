export type FilterFieldType = 'text' | 'select' | 'date' | 'number' | 'checkbox';

export interface SelectOption {
  value: string;
  label: string;
}

export interface FilterFieldConfig {
  key: string;
  label: string;
  type: FilterFieldType;
  options?: SelectOption[];
  placeholder?: string;
}

// Dates are stored as ISO strings; multi-checkbox values as string[]
export type FilterValue = string | number | string[] | null;
export type FilterState = Record<string, FilterValue>;

export interface FilterPanelProps {
  open: boolean;
  onClose: () => void;
  onApply: (filters: FilterState) => void;
  onReset: () => void;
  filterConfig: FilterFieldConfig[];
  filterState: FilterState;
  setFilterState: (state: FilterState) => void;
}
