'use client';

import { memo, useCallback, useId } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import IconButton from '@mui/material/IconButton';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CloseIcon from '@mui/icons-material/Close';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

import ModalTransition from './ModalTransition';
import type { ButtonAlignment, ModalProps } from './types';

const VARIANT_TITLE_COLORS = {
  default: undefined,
  confirmation: 'warning.main',
  form: 'primary.main',
  alert: 'error.main',
} as const;

function resolveJustifyContent(alignment: ButtonAlignment): string {
  if (alignment === 'left') return 'flex-start';
  if (alignment === 'center') return 'center';
  if (alignment === 'space-between') return 'space-between';
  return 'flex-end';
}

function Modal({
  open,
  onClose,
  title,
  children,
  actions,
  maxWidth = 'sm',
  fullWidth = true,
  loading = false,
  disableBackdropClick = false,
  showCloseButton = true,
  variant = 'default',
  buttonAlignment = 'right',
  transitionVariant = 'fade',
  transitionDuration = 250,
  sx,
  titleSx,
  contentSx,
  actionsSx,
}: Readonly<ModalProps>) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const titleId = useId();
  const descriptionId = useId();

  const handleClose = useCallback(
    (_event: Record<string, unknown>, reason: 'backdropClick' | 'escapeKeyDown') => {
      if (loading) return;
      if (disableBackdropClick && reason === 'backdropClick') return;
      onClose();
    },
    [loading, disableBackdropClick, onClose],
  );

  const titleColor = VARIANT_TITLE_COLORS[variant];
  const justifyContent = resolveJustifyContent(buttonAlignment);
  const borderRadius = Number(theme.shape.borderRadius) * 2;

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth={maxWidth}
      fullWidth={fullWidth}
      fullScreen={fullScreen}
      aria-labelledby={title ? titleId : undefined}
      aria-describedby={children ? descriptionId : undefined}
      slots={{ transition: ModalTransition }}
      slotProps={{
        transition: {
          variant: transitionVariant,
          duration: transitionDuration,
        } as object,
      }}
      sx={{
        '& .MuiDialog-paper': {
          borderRadius: `${borderRadius}px`,
          boxShadow: theme.shadows[8],
          backgroundImage: 'none',
        },
        ...sx,
      }}
    >
      {title && (
        <DialogTitle
          id={titleId}
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: theme.spacing(1),
            px: theme.spacing(3),
            pt: theme.spacing(2.5),
            pb: theme.spacing(1),
            ...titleSx,
          }}
        >
          <Typography
            component="span"
            variant="h6"
            color={titleColor}
            sx={{ fontWeight: 600, lineHeight: 1.3 }}
          >
            {title}
          </Typography>

          {showCloseButton && (
            <IconButton
              aria-label="close modal"
              onClick={onClose}
              disabled={loading}
              size="small"
              sx={{
                color: theme.palette.text.secondary,
                ml: 'auto',
                flexShrink: 0,
                '&:hover': {
                  color: theme.palette.text.primary,
                  backgroundColor: theme.palette.action.hover,
                },
              }}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          )}
        </DialogTitle>
      )}

      <DialogContent
        id={descriptionId}
        sx={{
          px: theme.spacing(3),
          py: theme.spacing(2),
          position: 'relative',
          ...contentSx,
        }}
      >
        {children}

        {loading && (
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: theme.palette.background.paper,
              opacity: 0.7,
              borderRadius: 'inherit',
              zIndex: 1,
            }}
          >
            <CircularProgress size={32} />
          </Box>
        )}
      </DialogContent>

      {actions && (
        <DialogActions
          sx={{
            px: theme.spacing(3),
            pb: theme.spacing(2.5),
            pt: theme.spacing(1),
            gap: theme.spacing(1),
            justifyContent,
            flexWrap: 'wrap',
            ...actionsSx,
          }}
        >
          {actions}
        </DialogActions>
      )}
    </Dialog>
  );
}

export default memo(Modal);
