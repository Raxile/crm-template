import type { ReactNode } from 'react';

export type RowData = Record<string, unknown>;

export type ColumnType =
  | 'avatar'
  | 'image'
  | 'file'
  | 'switch'
  | 'toggle'
  | 'chip'
  | 'badges'
  | 'currency'
  | 'date'
  | 'text';

export type FileType = 'image' | 'pdf' | 'text' | 'json' | 'doc' | 'excel' | 'unknown';

export type TotalConfig = 'sum' | 'count' | ((data: RowData[]) => number | string);

export interface TableColumn {
  key: string;
  header: string;
  type?: ColumnType;
  render?: (row: RowData) => ReactNode;
  isSortable?: boolean;
  headerNotFormat?: boolean;
  rowHeader?: (header: string, column: TableColumn) => ReactNode;
  isCopy?: boolean;
  maxWidth?: number | string;
  // avatar
  avatarSize?: number;
  getAvatarSrc?: (row: RowData) => string;
  getTitle?: (row: RowData) => string;
  getSubtitle?: (row: RowData) => string;
  titleKey?: string;
  subtitleKey?: string;
  // image / file
  getSrc?: (row: RowData) => string;
  getValue?: (value: unknown, row: RowData) => unknown;
  onClickFile?: (fileUrl: string, fileType: string, row: RowData) => void;
  // currency
  currencySymbol?: string;
  // text / click
  onClick?: (row: RowData) => void;
  // chip
  getColor?: (value: unknown, row: RowData) => string;
  // toggle
  onToggle?: (row: RowData, checked: boolean) => void;
  // row coloring
  getColumnsColor?: (value: unknown, row: RowData) => string | undefined;
}

export interface TableAction {
  label: string;
  icon: string;
  disabled?: boolean;
  getHref?: (row: RowData) => string;
}
