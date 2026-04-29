'use client';

import { alpha, Button, Tooltip, Typography, useTheme } from '@mui/material';
import type { ActionButtonProps } from './types/data-toolbar';

const ActionButton: React.FC<ActionButtonProps> = ({ icon, label, count, active, onClick }) => {
  const theme = useTheme();
  const primary = theme.palette.primary.main;

  return (
    <Tooltip title={label} arrow enterDelay={600}>
      <Button
        size="small"
        onClick={onClick}
        startIcon={icon}
        aria-pressed={active}
        sx={{
          borderRadius: '8px',
          px: 1.25,
          py: 0.6,
          minWidth: 0,
          color: active ? primary : theme.palette.text.secondary,
          backgroundColor: active ? alpha(primary, 0.08) : 'transparent',
          textTransform: 'none',
          fontSize: '0.8125rem',
          fontWeight: active ? 600 : 400,
          letterSpacing: 0,
          transition: 'background-color 0.15s ease, color 0.15s ease',
          '&:hover': {
            backgroundColor: active ? alpha(primary, 0.14) : theme.palette.action.hover,
          },
          '& .MuiButton-startIcon': { mr: 0.75 },
        }}
      >
        <span>{label}</span>
        {typeof count === 'number' && count > 0 && (
          <Typography
            component="span"
            sx={{ color: primary, fontWeight: 700, fontSize: '0.8125rem', ml: 0.5 }}
          >
            / {count}
          </Typography>
        )}
      </Button>
    </Tooltip>
  );
};

export default ActionButton;
