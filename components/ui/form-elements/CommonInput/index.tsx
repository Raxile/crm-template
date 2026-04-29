'use client';

import { memo, useState, useCallback } from 'react';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import ClearIcon from '@mui/icons-material/Clear';
import { useDebouncedCallback } from '../hooks/useDebounce';
import type { CommonInputProps } from './types';

function CommonInput({
  name,
  label,
  value,
  defaultValue,
  onChange,
  onBlur,
  type = 'text',
  placeholder,
  required = false,
  disabled = false,
  readOnly = false,
  autoFocus = false,
  autoComplete,
  error = false,
  helperText,
  fullWidth = true,
  size = 'small',
  prefix,
  suffix,
  showClear = false,
  multiline = false,
  rows,
  maxRows,
  debounceMs,
  onDebouncedChange,
  slotProps,
  sx,
}: Readonly<CommonInputProps>) {
  const isControlled = value !== undefined;
  const [showPassword, setShowPassword] = useState(false);

  const fireDebounced = useDebouncedCallback((val: string) => {
    onDebouncedChange?.(val);
  }, debounceMs ?? 300);

  const handleChange: React.ChangeEventHandler<HTMLInputElement> = useCallback(
    (e) => {
      onChange?.(e);
      if (debounceMs !== undefined && onDebouncedChange) {
        fireDebounced(e.target.value);
      }
    },
    [onChange, debounceMs, onDebouncedChange, fireDebounced],
  );

  const handleClear = useCallback(() => {
    const syntheticEvent = {
      target: { name, value: '' },
    } as React.ChangeEvent<HTMLInputElement>;
    onChange?.(syntheticEvent);
    onDebouncedChange?.('');
  }, [name, onChange, onDebouncedChange]);

  const resolvedType = type === 'password' ? (showPassword ? 'text' : 'password') : type;

  const endAdornmentContent = (() => {
    const nodes: React.ReactNode[] = [];
    if (showClear && value !== '' && value !== undefined && value !== null) {
      nodes.push(
        <IconButton
          key="clear"
          onClick={handleClear}
          size="small"
          tabIndex={-1}
          aria-label="clear input"
        >
          <ClearIcon sx={{ fontSize: 16 }} />
        </IconButton>,
      );
    }
    if (type === 'password') {
      nodes.push(
        <IconButton
          key="toggle"
          onClick={() => setShowPassword((p) => !p)}
          size="small"
          tabIndex={-1}
          aria-label={showPassword ? 'hide password' : 'show password'}
        >
          {showPassword ? (
            <VisibilityOffIcon sx={{ fontSize: 18 }} />
          ) : (
            <VisibilityIcon sx={{ fontSize: 18 }} />
          )}
        </IconButton>,
      );
    }
    if (suffix) nodes.push(<span key="suffix">{suffix}</span>);
    return nodes.length ? nodes : undefined;
  })();

  return (
    <TextField
      name={name}
      label={label}
      {...(isControlled ? { value: value ?? '' } : { defaultValue })}
      onChange={handleChange}
      onBlur={onBlur}
      type={resolvedType}
      placeholder={placeholder}
      required={required}
      disabled={disabled}
      error={error}
      helperText={helperText}
      fullWidth={fullWidth}
      size={size}
      multiline={multiline}
      rows={rows}
      maxRows={maxRows}
      autoFocus={autoFocus}
      autoComplete={autoComplete}
      slotProps={{
        ...slotProps,
        input: {
          ...slotProps?.input,
          readOnly,
          startAdornment: prefix ? (
            <InputAdornment position="start">{prefix}</InputAdornment>
          ) : undefined,
          endAdornment: endAdornmentContent ? (
            <InputAdornment position="end">{endAdornmentContent}</InputAdornment>
          ) : undefined,
        },
      }}
      sx={sx}
    />
  );
}

export default memo(CommonInput);
