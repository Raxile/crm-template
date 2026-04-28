'use client';

import { memo } from 'react';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import type { SxProps, Theme } from '@mui/material';
import type { ReactNode } from 'react';

export interface FormFieldProps {
  children: ReactNode;
  loading?: boolean;
  skeletonHeight?: number;
  sx?: SxProps<Theme>;
}

function FormField({
  children,
  loading = false,
  skeletonHeight = 40,
  sx,
}: Readonly<FormFieldProps>) {
  if (loading) {
    return (
      <Box sx={sx}>
        <Skeleton variant="rounded" height={skeletonHeight} animation="wave" />
      </Box>
    );
  }
  return <Box sx={sx}>{children}</Box>;
}

export default memo(FormField);
