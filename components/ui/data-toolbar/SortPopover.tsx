'use client';

import React, { useState } from 'react';
import {
  Box,
  Button,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Popover,
  Select,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
  useTheme,
} from '@mui/material';
import { ArrowDownward, ArrowUpward } from '@mui/icons-material';
import type { SortPopoverProps } from './types/data-toolbar';

const SortPopover: React.FC<SortPopoverProps> = ({
  anchorEl,
  open,
  onClose,
  columns,
  appliedKey,
  appliedOrder,
  onSave,
  onReset,
}) => {
  const theme = useTheme();
  const [pendingKey, setPendingKey] = useState(appliedKey);
  const [pendingOrder, setPendingOrder] = useState<'asc' | 'desc'>(
    appliedOrder === 'desc' ? 'desc' : 'asc',
  );

  const handleSave = () => {
    onSave(pendingKey, pendingOrder);
    onClose();
  };

  const handleReset = () => {
    onReset();
    onClose();
  };

  return (
    <Popover
      open={open}
      anchorEl={anchorEl}
      onClose={onClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      transformOrigin={{ vertical: 'top', horizontal: 'left' }}
      slotProps={{
        transition: {
          onEnter: () => {
            setPendingKey(appliedKey);
            setPendingOrder(appliedOrder === 'desc' ? 'desc' : 'asc');
          },
        },
        paper: {
          elevation: 6,
          sx: {
            mt: 0.75,
            borderRadius: 2,
            minWidth: 280,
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
          Sort
        </Typography>
      </Box>
      <Divider />
      <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <FormControl size="small" fullWidth>
          <InputLabel>Field</InputLabel>
          <Select label="Field" value={pendingKey} onChange={(e) => setPendingKey(e.target.value)}>
            {columns.map((col) => (
              <MenuItem key={col.key} value={col.key}>
                {col.header}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <ToggleButtonGroup
          exclusive
          value={pendingOrder}
          onChange={(_, v: 'asc' | 'desc' | null) => {
            if (v) setPendingOrder(v);
          }}
          size="small"
          fullWidth
        >
          <ToggleButton value="asc" sx={{ gap: 0.75, textTransform: 'none', flex: 1 }}>
            <ArrowUpward sx={{ fontSize: 14 }} />
            Ascending
          </ToggleButton>
          <ToggleButton value="desc" sx={{ gap: 0.75, textTransform: 'none', flex: 1 }}>
            <ArrowDownward sx={{ fontSize: 14 }} />
            Descending
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>
      <Divider />
      <Box sx={{ px: 2, py: 1.25, display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
        <Button size="small" onClick={handleReset} sx={{ textTransform: 'none' }}>
          Reset
        </Button>
        <Button
          size="small"
          variant="contained"
          onClick={handleSave}
          disabled={!pendingKey}
          sx={{ textTransform: 'none', boxShadow: 'none', '&:hover': { boxShadow: 'none' } }}
        >
          Save
        </Button>
      </Box>
    </Popover>
  );
};

export default SortPopover;
