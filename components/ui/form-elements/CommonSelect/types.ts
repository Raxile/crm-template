import type { ReactNode } from 'react';
import type { SxProps, Theme } from '@mui/material';

export interface SelectOption {
  label: string;
  value: string | number;
  disabled?: boolean | undefined;
  [key: string]: unknown;
}

export interface CommonSelectProps {
  name: string;
  label?: string | undefined;
  options?: SelectOption[] | undefined;
  placeholder?: string | undefined;

  value?: string | number | (string | number)[] | null | undefined;
  onChange?: ((value: string | number | (string | number)[] | null) => void) | undefined;
  onBlur?: (() => void) | undefined;

  multiple?: boolean | undefined;
  disabled?: boolean | undefined;
  required?: boolean | undefined;
  error?: boolean | undefined;
  helperText?: string | undefined;
  fullWidth?: boolean | undefined;
  size?: 'small' | 'medium' | undefined;

  loading?: boolean | undefined;
  loadingText?: string | undefined;
  noOptionsText?: string | undefined;

  renderOption?: ((option: SelectOption) => ReactNode) | undefined;
  onInputChange?: ((inputValue: string) => void) | undefined;

  sx?: SxProps<Theme> | undefined;
}
