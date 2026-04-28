import type { SxProps, Theme } from '@mui/material';

export interface FileItem {
  id: string;
  file: File;
  preview?: string;
  error?: string;
}

export interface CommonFileUploadProps {
  name: string;
  label?: string;
  value?: FileItem[];
  onChange?: (files: FileItem[]) => void;
  onBlur?: () => void;
  multiple?: boolean;
  accept?: string;
  maxSizeBytes?: number;
  maxFiles?: number;
  disabled?: boolean;
  required?: boolean;
  error?: boolean;
  helperText?: string;
  fullWidth?: boolean;
  sx?: SxProps<Theme>;
}
