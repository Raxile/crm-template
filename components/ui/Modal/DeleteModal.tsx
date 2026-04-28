"use client";

import { memo } from "react";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineRounded";
import Stack from "@mui/material/Stack";
import { useTheme } from "@mui/material/styles";
import Modal from "./Modal";

export interface DeleteModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  loading?: boolean;
  title?: string;
  description?: string;
  itemName?: string;
  confirmLabel?: string;
  cancelLabel?: string;
}

function DeleteModal({
  open,
  onClose,
  onConfirm,
  loading = false,
  title = "Delete Item",
  description,
  itemName,
  confirmLabel = "Delete",
  cancelLabel = "Cancel",
}: Readonly<DeleteModalProps>) {
  const theme = useTheme();

  const bodyText =
    description ??
    (itemName
      ? `Are you sure you want to delete "${itemName}"? This action cannot be undone.`
      : "Are you sure you want to delete this item? This action cannot be undone.");

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={
        <Stack direction="row" sx={{ alignItems: "center", gap: 1 }}>
          <DeleteOutlineIcon sx={{ color: theme.palette.error.main, fontSize: 22 }} />
          {title}
        </Stack>
      }
      variant="alert"
      maxWidth="xs"
      fullWidth
      loading={loading}
      disableBackdropClick={loading}
      buttonAlignment="space-between"
      actions={
        <>
          <Button variant="outlined" color="inherit" onClick={onClose} disabled={loading}>
            {cancelLabel}
          </Button>
          <Button variant="contained" color="error" onClick={onConfirm} disabled={loading}>
            {confirmLabel}
          </Button>
        </>
      }
    >
      <Typography variant="body2" color="text.secondary">
        {bodyText}
      </Typography>
    </Modal>
  );
}

export default memo(DeleteModal);
