import type { ReactNode } from "react";
import type { SxProps, Theme } from "@mui/material";

export interface RadioOption {
  label: ReactNode;
  value: string;
  disabled?: boolean | undefined;
}

export interface CommonRadioGroupProps {
  name: string;
  label?: string | undefined;
  options: RadioOption[];
  value?: string | undefined;
  onChange?: ((value: string) => void) | undefined;
  onBlur?: (() => void) | undefined;
  row?: boolean | undefined;
  required?: boolean | undefined;
  disabled?: boolean | undefined;
  error?: boolean | undefined;
  helperText?: string | undefined;
  size?: "small" | "medium" | undefined;
  sx?: SxProps<Theme> | undefined;
}
