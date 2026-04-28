"use client";

/**
 * Example usage of the Modal component.
 * This file is for reference only — not imported anywhere.
 */

import { useState } from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Modal from "./Modal";

// ── 1. Basic informational modal ────────────────────────────────────────────

export function BasicModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="contained" onClick={() => setOpen(true)}>
        Open Modal
      </Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Welcome"
        actions={
          <Button variant="contained" onClick={() => setOpen(false)}>
            Got it
          </Button>
        }
      >
        <Typography>This is a basic informational modal.</Typography>
      </Modal>
    </>
  );
}

// ── 2. Confirmation modal (variant="confirmation") ───────────────────────────

export function ConfirmationModalExample() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setOpen(false);
  };

  return (
    <>
      <Button color="warning" variant="outlined" onClick={() => setOpen(true)}>
        Delete Item
      </Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Delete this item?"
        variant="confirmation"
        maxWidth="xs"
        loading={loading}
        disableBackdropClick
        buttonAlignment="space-between"
        actions={
          <>
            <Button variant="outlined" onClick={() => setOpen(false)} disabled={loading}>
              Cancel
            </Button>
            <Button variant="contained" color="error" onClick={handleConfirm} disabled={loading}>
              Delete
            </Button>
          </>
        }
      >
        <Typography>
          This action cannot be undone. The item will be permanently removed.
        </Typography>
      </Modal>
    </>
  );
}

// ── 3. Form modal (variant="form", slide transition) ─────────────────────────

export function FormModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="contained" color="primary" onClick={() => setOpen(true)}>
        Edit Profile
      </Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Edit Profile"
        variant="form"
        maxWidth="sm"
        transitionVariant="slide"
        transitionDuration={300}
        actions={
          <>
            <Button variant="outlined" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="contained" onClick={() => setOpen(false)}>
              Save Changes
            </Button>
          </>
        }
      >
        <Stack spacing={2} sx={{ pt: 1 }}>
          <TextField label="First Name" fullWidth size="small" />
          <TextField label="Last Name" fullWidth size="small" />
          <TextField label="Email" fullWidth size="small" type="email" />
        </Stack>
      </Modal>
    </>
  );
}

// ── 4. Alert modal (variant="alert") ────────────────────────────────────────

export function AlertModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button color="error" variant="outlined" onClick={() => setOpen(true)}>
        Show Alert
      </Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Session Expired"
        variant="alert"
        maxWidth="xs"
        showCloseButton={false}
        buttonAlignment="center"
        actions={
          <Button variant="contained" color="error" onClick={() => setOpen(false)}>
            Re-authenticate
          </Button>
        }
      >
        <Typography>Your session has expired. Please log in again to continue.</Typography>
      </Modal>
    </>
  );
}
