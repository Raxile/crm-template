import type { ReactNode } from 'react';
import type { SxProps, Theme } from '@mui/material';
import type { TextFieldProps } from '@mui/material/TextField';

export type InputType = 'text' | 'password' | 'number' | 'email' | 'tel' | 'url' | 'search';

export interface CommonInputProps {
  name: string;
  label?: string | undefined;
  value?: string | number | undefined;
  defaultValue?: string | number | undefined;
  onChange?: React.ChangeEventHandler<HTMLInputElement> | undefined;
  onBlur?: React.FocusEventHandler<HTMLInputElement> | undefined;

  type?: InputType | undefined;
  placeholder?: string | undefined;
  required?: boolean | undefined;
  disabled?: boolean | undefined;
  readOnly?: boolean | undefined;
  autoFocus?: boolean | undefined;
  autoComplete?: string | undefined;

  error?: boolean | undefined;
  helperText?: string | undefined;
  fullWidth?: boolean | undefined;
  size?: 'small' | 'medium' | undefined;

  prefix?: ReactNode;
  suffix?: ReactNode;
  showClear?: boolean | undefined;
  multiline?: boolean | undefined;
  rows?: number | undefined;
  maxRows?: number | undefined;

  debounceMs?: number | undefined;
  onDebouncedChange?: ((value: string) => void) | undefined;

  slotProps?: TextFieldProps['slotProps'] | undefined;
  sx?: SxProps<Theme> | undefined;
}
