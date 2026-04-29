'use client';

import { Box, Divider, MenuList, Popover, Typography, useTheme } from '@mui/material';
import type { ToolbarPopoverProps } from './types/data-toolbar';

const ToolbarPopover: React.FC<ToolbarPopoverProps> = ({
  anchorEl,
  open,
  onClose,
  title,
  minWidth = 220,
  children,
}) => {
  const theme = useTheme();

  return (
    <Popover
      open={open}
      anchorEl={anchorEl}
      onClose={onClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      transformOrigin={{ vertical: 'top', horizontal: 'left' }}
      slotProps={{
        paper: {
          elevation: 6,
          sx: {
            mt: 0.75,
            borderRadius: 2,
            minWidth,
            border: `1px solid ${theme.palette.divider}`,
          },
        },
      }}
    >
      <Box sx={{ px: 2, py: 1.25 }}>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{
            textTransform: 'uppercase',
            letterSpacing: 0.8,
            fontSize: '0.7rem',
            fontWeight: 700,
          }}
        >
          {title}
        </Typography>
      </Box>
      <Divider />
      <MenuList sx={{ maxHeight: 320, overflowY: 'auto', py: 0.5 }}>{children}</MenuList>
    </Popover>
  );
};

export default ToolbarPopover;
