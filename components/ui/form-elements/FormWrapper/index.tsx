'use client';

import { memo } from 'react';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import { alpha, useTheme } from '@mui/material/styles';
import {
  FormProvider,
  type UseFormReturn,
  type FieldValues,
  type SubmitHandler,
} from 'react-hook-form';
import type { SxProps, Theme } from '@mui/material';
import type { ReactNode } from 'react';

export interface FormWrapperProps<T extends FieldValues> {
  methods: UseFormReturn<T>;
  onSubmit: SubmitHandler<T>;
  loading?: boolean;
  id?: string;
  children: ReactNode;
  sx?: SxProps<Theme>;
}

function FormWrapper<T extends FieldValues>({
  methods,
  onSubmit,
  loading = false,
  id,
  children,
  sx,
}: Readonly<FormWrapperProps<T>>) {
  const theme = useTheme();

  return (
    <FormProvider {...methods}>
      <Box
        component="form"
        id={id}
        noValidate
        onSubmit={methods.handleSubmit(onSubmit)}
        sx={{ position: 'relative', ...sx }}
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
              backgroundColor: alpha(theme.palette.background.paper, 0.65),
              backdropFilter: 'blur(2px)',
              borderRadius: 'inherit',
              zIndex: 10,
            }}
          >
            <CircularProgress size={36} />
          </Box>
        )}
      </Box>
    </FormProvider>
  );
}

export default memo(FormWrapper) as typeof FormWrapper;
