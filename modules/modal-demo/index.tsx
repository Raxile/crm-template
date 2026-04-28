'use client';

import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import { useTheme } from '@mui/material/styles';
import Modal, { DeleteModal, ConfirmationModal } from '@/components/ui/Modal';

type ActiveDemo =
  | 'basic'
  | 'confirmation'
  | 'form'
  | 'alert'
  | 'loading'
  | 'slide'
  | 'delete'
  | 'confirm-warning'
  | 'confirm-info'
  | 'confirm-error'
  | null;

export default function ModalDemo() {
  const theme = useTheme();
  const [active, setActive] = useState<ActiveDemo>(null);
  const [formLoading, setFormLoading] = useState(false);
  const [confirmLoading, setConfirmLoading] = useState(false);

  const open = (key: ActiveDemo) => () => setActive(key);
  const close = () => {
    setActive(null);
    setFormLoading(false);
    setConfirmLoading(false);
  };

  const handleFormSubmit = async () => {
    setFormLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    setFormLoading(false);
    close();
  };

  const handleConfirm = async () => {
    setConfirmLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setConfirmLoading(false);
    close();
  };

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', py: theme.spacing(5), px: theme.spacing(3) }}>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: theme.spacing(1) }}>
        Modal Component Demo
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: theme.spacing(4) }}>
        Showcasing all variants, transitions, loading states, and alignment options.
      </Typography>

      {/* ── Variants ── */}
      <SectionLabel label="Variants" />
      <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 2, mb: theme.spacing(5) }}>
        <Button variant="contained" onClick={open('basic')}>
          Default
        </Button>
        <Button variant="contained" color="warning" onClick={open('confirmation')}>
          Confirmation
        </Button>
        <Button variant="contained" color="primary" onClick={open('form')}>
          Form
        </Button>
        <Button variant="contained" color="error" onClick={open('alert')}>
          Alert
        </Button>
      </Stack>

      <Divider sx={{ mb: theme.spacing(4) }} />

      {/* ── Common modals ── */}
      <SectionLabel label="Common Modals" />
      <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 2, mb: theme.spacing(5) }}>
        <Button variant="contained" color="error" onClick={open('delete')}>
          Delete Modal
        </Button>
        <Button variant="contained" color="warning" onClick={open('confirm-warning')}>
          Confirm (Warning)
        </Button>
        <Button variant="contained" color="info" onClick={open('confirm-info')}>
          Confirm (Info)
        </Button>
        <Button
          variant="contained"
          color="error"
          onClick={open('confirm-error')}
          sx={{ opacity: 0.85 }}
        >
          Confirm (Error)
        </Button>
      </Stack>

      <Divider sx={{ mb: theme.spacing(4) }} />

      {/* ── States & transitions ── */}
      <SectionLabel label="States & Transitions" />
      <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 2 }}>
        <Button variant="outlined" onClick={open('loading')}>
          Loading State
        </Button>
        <Button variant="outlined" onClick={open('slide')}>
          Slide Transition
        </Button>
      </Stack>

      {/* ──────────────────────────────────────────────────────── */}
      {/* Default */}
      <Modal
        open={active === 'basic'}
        onClose={close}
        title="What is this component?"
        maxWidth="sm"
        actions={
          <Button variant="contained" onClick={close}>
            Got it
          </Button>
        }
      >
        <Typography>
          This is a fully reusable <strong>Modal</strong> component built with MUI v9. It supports
          variants, custom transitions, loading states, responsive design, and full accessibility
          via <code>aria-labelledby</code> / <code>aria-describedby</code>.
        </Typography>
      </Modal>

      {/* Confirmation */}
      <Modal
        open={active === 'confirmation'}
        onClose={close}
        title="Delete this record?"
        variant="confirmation"
        maxWidth="xs"
        loading={confirmLoading}
        disableBackdropClick
        buttonAlignment="space-between"
        actions={
          <>
            <Button variant="outlined" onClick={close} disabled={confirmLoading}>
              Cancel
            </Button>
            <Button
              variant="contained"
              color="error"
              onClick={handleConfirm}
              disabled={confirmLoading}
            >
              Yes, delete
            </Button>
          </>
        }
      >
        <Typography>
          This action is permanent. The record will be removed and cannot be recovered.
        </Typography>
      </Modal>

      {/* Form */}
      <Modal
        open={active === 'form'}
        onClose={close}
        title="Edit Profile"
        variant="form"
        maxWidth="sm"
        loading={formLoading}
        disableBackdropClick
        actions={
          <>
            <Button variant="outlined" onClick={close} disabled={formLoading}>
              Cancel
            </Button>
            <Button variant="contained" onClick={handleFormSubmit} disabled={formLoading}>
              Save Changes
            </Button>
          </>
        }
      >
        <Stack spacing={2} sx={{ pt: 1 }}>
          <Stack direction="row" spacing={2}>
            <TextField label="First Name" fullWidth size="small" defaultValue="Jane" />
            <TextField label="Last Name" fullWidth size="small" defaultValue="Doe" />
          </Stack>
          <TextField
            label="Email"
            fullWidth
            size="small"
            type="email"
            defaultValue="jane@example.com"
          />
          <TextField label="Role" fullWidth size="small" defaultValue="CRM Manager" />
        </Stack>
      </Modal>

      {/* Alert */}
      <Modal
        open={active === 'alert'}
        onClose={close}
        title="Session Expired"
        variant="alert"
        maxWidth="xs"
        showCloseButton={false}
        disableBackdropClick
        buttonAlignment="center"
        actions={
          <Button variant="contained" color="error" onClick={close}>
            Re-authenticate
          </Button>
        }
      >
        <Typography>
          Your session has timed out due to inactivity. Please log in again to continue.
        </Typography>
      </Modal>

      {/* Loading overlay */}
      <Modal
        open={active === 'loading'}
        onClose={close}
        title="Processing Request"
        loading
        maxWidth="xs"
        actions={
          <Button variant="outlined" onClick={close} disabled>
            Cancel
          </Button>
        }
      >
        <Typography>
          Saving your data — actions and close are disabled while loading is true.
        </Typography>
      </Modal>

      {/* Slide transition */}
      <Modal
        open={active === 'slide'}
        onClose={close}
        title="Slide Transition"
        transitionVariant="slide"
        transitionDuration={350}
        maxWidth="xs"
        actions={
          <Button variant="contained" onClick={close}>
            Close
          </Button>
        }
      >
        <Typography>
          This modal uses a <strong>Slide up</strong> transition with a 350 ms duration.
        </Typography>
      </Modal>

      {/* ── Common: Delete ── */}
      <DeleteModal
        open={active === 'delete'}
        onClose={close}
        onConfirm={handleConfirm}
        loading={confirmLoading}
        itemName="Player Record #4821"
      />

      {/* ── Common: Confirmation variants ── */}
      <ConfirmationModal
        open={active === 'confirm-warning'}
        onClose={close}
        onConfirm={handleConfirm}
        loading={confirmLoading}
        severity="warning"
        title="Unsaved Changes"
        description="You have unsaved changes. Leaving now will discard them. Are you sure you want to continue?"
        confirmLabel="Discard"
      />

      <ConfirmationModal
        open={active === 'confirm-info'}
        onClose={close}
        onConfirm={handleConfirm}
        loading={confirmLoading}
        severity="info"
        title="Publish Template"
        description="This template will become visible to all users. You can unpublish it at any time."
        confirmLabel="Publish"
      />

      <ConfirmationModal
        open={active === 'confirm-error'}
        onClose={close}
        onConfirm={handleConfirm}
        loading={confirmLoading}
        severity="error"
        title="Revoke Access"
        description="This will immediately revoke the user's access. They will be logged out of all active sessions."
        confirmLabel="Revoke"
      />
    </Box>
  );
}

function SectionLabel({ label }: { readonly label: string }) {
  return (
    <Box sx={{ mb: 2 }}>
      <Chip label={label} size="small" variant="outlined" color="primary" />
    </Box>
  );
}
