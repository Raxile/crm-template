'use client';

import { memo } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import { useTheme, alpha } from '@mui/material/styles';
import type { ReactNode } from 'react';

interface DemoSectionProps {
  title: string;
  children: ReactNode;
  badge?: string;
}

function DemoSection({ title, children, badge }: Readonly<DemoSectionProps>) {
  const theme = useTheme();
  return (
    <Box sx={{ mb: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
        <Typography variant="subtitle2" sx={{ color: theme.palette.text.secondary }}>
          {title}
        </Typography>
        {badge && <Chip label={badge} size="small" color="primary" variant="outlined" />}
      </Box>
      <Box
        sx={{
          p: 2.5,
          borderRadius: `${Number(theme.shape.borderRadius)}px`,
          border: `1px solid ${theme.palette.border?.default ?? theme.palette.divider}`,
          backgroundColor: alpha(theme.palette.primary.main, 0.02),
        }}
      >
        {children}
      </Box>
    </Box>
  );
}

export default memo(DemoSection);
