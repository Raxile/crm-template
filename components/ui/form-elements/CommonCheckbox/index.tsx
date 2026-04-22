"use client";

import { memo, useCallback, useMemo } from "react";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormHelperText from "@mui/material/FormHelperText";
import Checkbox from "@mui/material/Checkbox";
import Divider from "@mui/material/Divider";
import { useTheme } from "@mui/material/styles";
import type { CommonCheckboxProps, CommonCheckboxGroupProps } from "./types";

// ── Single checkbox ───────────────────────────────────────────────────────────

function CommonCheckbox({
  name,
  label,
  checked = false,
  onChange,
  onBlur,
  required = false,
  disabled = false,
  error = false,
  helperText,
  size = "small",
  sx,
}: Readonly<CommonCheckboxProps>) {
  const theme = useTheme();

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange?.(e.target.checked);
    },
    [onChange]
  );

  return (
    <FormControl error={error} required={required} sx={sx}>
      <FormControlLabel
        control={
          <Checkbox
            name={name}
            checked={checked}
            onChange={handleChange}
            onBlur={onBlur}
            disabled={disabled}
            size={size}
          />
        }
        label={label}
        sx={{
          "& .MuiFormControlLabel-label": {
            fontSize: "0.875rem",
            color: theme.palette.text.primary,
          },
        }}
      />
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
}

// ── Checkbox group ────────────────────────────────────────────────────────────

function CommonCheckboxGroup({
  name,
  label,
  options,
  value = [],
  onChange,
  onBlur,
  required = false,
  disabled = false,
  error = false,
  helperText,
  showSelectAll = false,
  row = false,
  size = "small",
  sx,
}: Readonly<CommonCheckboxGroupProps>) {
  const theme = useTheme();

  const allChecked = useMemo(
    () => options.length > 0 && options.every((o) => value.includes(o.value)),
    [options, value]
  );
  const someChecked = useMemo(
    () => options.some((o) => value.includes(o.value)),
    [options, value]
  );

  const handleToggle = useCallback(
    (optValue: string, checked: boolean) => {
      const next = checked
        ? [...value, optValue]
        : value.filter((v) => v !== optValue);
      onChange?.(next);
    },
    [value, onChange]
  );

  const handleSelectAll = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange?.(e.target.checked ? options.map((o) => o.value) : []);
    },
    [options, onChange]
  );

  return (
    <FormControl
      component="fieldset"
      error={error}
      disabled={disabled}
      required={required}
      sx={sx}
    >
      {label && (
        <FormLabel
          component="legend"
          sx={{
            fontSize: "0.8125rem",
            color: theme.palette.text.secondary,
            mb: 0.5,
            "&.Mui-focused": { color: theme.palette.primary.main },
            "&.Mui-error": { color: theme.palette.error.main },
          }}
        >
          {label}
        </FormLabel>
      )}

      {showSelectAll && (
        <>
          <FormControlLabel
            control={
              <Checkbox
                checked={allChecked}
                indeterminate={someChecked && !allChecked}
                onChange={handleSelectAll}
                size={size}
                name={`${name}-select-all`}
              />
            }
            label={
              <span style={{ fontWeight: 600, fontSize: "0.875rem" }}>
                Select all
              </span>
            }
          />
          <Divider sx={{ my: 0.5 }} />
        </>
      )}

      <FormGroup row={row} onBlur={onBlur}>
        {options.map((opt) => (
          <FormControlLabel
            key={opt.value}
            disabled={opt.disabled || disabled}
            control={
              <Checkbox
                name={name}
                value={opt.value}
                checked={value.includes(opt.value)}
                onChange={(e) => handleToggle(opt.value, e.target.checked)}
                size={size}
              />
            }
            label={opt.label}
            sx={{
              "& .MuiFormControlLabel-label": {
                fontSize: "0.875rem",
                color: theme.palette.text.primary,
              },
            }}
          />
        ))}
      </FormGroup>

      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
}

export const CheckboxGroup = memo(CommonCheckboxGroup);
export default memo(CommonCheckbox);
