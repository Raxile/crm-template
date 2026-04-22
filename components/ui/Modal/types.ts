import type { ReactNode } from "react";
import type { SxProps, Theme } from "@mui/material";
import type { DialogProps } from "@mui/material/Dialog";

export type ModalVariant = "default" | "confirmation" | "form" | "alert";
export type ButtonAlignment = "left" | "center" | "right" | "space-between";
export type TransitionVariant = "fade" | "slide";

export interface ModalProps {
  open: boolean;
  onClose: () => void;

  title?: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;

  maxWidth?: DialogProps["maxWidth"];
  fullWidth?: boolean;

  loading?: boolean;
  disableBackdropClick?: boolean;
  showCloseButton?: boolean;

  variant?: ModalVariant;
  buttonAlignment?: ButtonAlignment;

  transitionVariant?: TransitionVariant;
  transitionDuration?: number;

  sx?: SxProps<Theme>;
  titleSx?: SxProps<Theme>;
  contentSx?: SxProps<Theme>;
  actionsSx?: SxProps<Theme>;
}
