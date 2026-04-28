"use client";

import { memo } from "react";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import HelpOutlineIcon from "@mui/icons-material/Help";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { useTheme } from "@mui/material/styles";
import Modal from "./Modal";

export type ConfirmationSeverity = "warning" | "info" | "error";

export interface ConfirmationModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  loading?: boolean;
  title?: string;
  description?: string;
  severity?: ConfirmationSeverity;
  confirmLabel?: string;
  cancelLabel?: string;
}

const SEVERITY_CONFIG = {
  warning: {
    icon: WarningAmberIcon,
    color: "warning.main" as const,
    buttonColor: "warning" as const,
  },
  info: {
    icon: InfoOutlinedIcon,
    color: "info.main" as const,
    buttonColor: "primary" as const,
  },
  error: {
    icon: HelpOutlineIcon,
    color: "error.main" as const,
    buttonColor: "error" as const,
  },
};

function ConfirmationModal({
  open,
  onClose,
  onConfirm,
  loading = false,
  title = "Are you sure?",
  description = "Please confirm you want to proceed with this action.",
  severity = "warning",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
}: Readonly<ConfirmationModalProps>) {
  const theme = useTheme();
  const { icon: Icon, color, buttonColor } = SEVERITY_CONFIG[severity];

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={
        <Stack direction="row" sx={{ alignItems: "center", gap: 1 }}>
          <Icon sx={{ color: theme.palette[severity].main, fontSize: 22 }} />
          {title}
        </Stack>
      }
      variant="confirmation"
      maxWidth="xs"
      fullWidth
      loading={loading}
      disableBackdropClick={loading}
      buttonAlignment="space-between"
      titleSx={{ color }}
      actions={
        <>
          <Button variant="outlined" color="inherit" onClick={onClose} disabled={loading}>
            {cancelLabel}
          </Button>
          <Button variant="contained" color={buttonColor} onClick={onConfirm} disabled={loading}>
            {confirmLabel}
          </Button>
        </>
      }
    >
      <Typography variant="body2" color="text.secondary">
        {description}
      </Typography>
    </Modal>
  );
}

export default memo(ConfirmationModal);
