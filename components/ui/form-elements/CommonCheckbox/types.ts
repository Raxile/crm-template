import type { ReactNode } from "react";
import type { SxProps, Theme } from "@mui/material";

export interface CommonCheckboxProps {
  name: string;
  label?: ReactNode;
  checked?: boolean | undefined;
  onChange?: ((checked: boolean) => void) | undefined;
  onBlur?: (() => void) | undefined;
  required?: boolean | undefined;
  disabled?: boolean | undefined;
  error?: boolean | undefined;
  helperText?: string | undefined;
  size?: "small" | "medium" | undefined;
  sx?: SxProps<Theme> | undefined;
}

export interface CheckboxGroupOption {
  label: ReactNode;
  value: string;
  disabled?: boolean | undefined;
}

export interface CommonCheckboxGroupProps {
  name: string;
  label?: string | undefined;
  options: CheckboxGroupOption[];
  value?: string[] | undefined;
  onChange?: ((values: string[]) => void) | undefined;
  onBlur?: (() => void) | undefined;
  required?: boolean | undefined;
  disabled?: boolean | undefined;
  error?: boolean | undefined;
  helperText?: string | undefined;
  showSelectAll?: boolean | undefined;
  row?: boolean | undefined;
  size?: "small" | "medium" | undefined;
  sx?: SxProps<Theme> | undefined;
}
