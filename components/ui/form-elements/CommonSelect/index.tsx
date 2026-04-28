"use client";

import { memo, useMemo } from "react";
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import type { SelectOption, CommonSelectProps } from "./types";

function byValue(options: SelectOption[], val: string | number) {
  return options.find((o) => o.value === val);
}

function CommonSelect({
  name,
  label,
  options = [],
  placeholder,
  value,
  onChange,
  onBlur,
  multiple = false,
  disabled = false,
  required = false,
  error = false,
  helperText,
  fullWidth = true,
  size = "small",
  loading = false,
  loadingText = "Loading…",
  noOptionsText = "No options",
  renderOption,
  onInputChange,
  sx,
}: Readonly<CommonSelectProps>) {
  const singleValue = useMemo<SelectOption | null>(() => {
    if (multiple || value === null || value === undefined) return null;
    return byValue(options, value as string | number) ?? null;
  }, [multiple, value, options]);

  const multiValue = useMemo<SelectOption[]>(() => {
    if (!multiple || !Array.isArray(value)) return [];
    return value
      .map((v) => byValue(options, v))
      .filter((o): o is SelectOption => !!o);
  }, [multiple, value, options]);

  const optionRenderer = renderOption
    ? (
        props: React.HTMLAttributes<HTMLLIElement> & { key?: React.Key },
        option: SelectOption
      ) => {
        const { key, ...rest } = props;
        return (
          <li key={key} {...rest}>
            {renderOption(option)}
          </li>
        );
      }
    : undefined;

  const commonProps = {
    options,
    onBlur,
    onInputChange: (
      _: React.SyntheticEvent,
      v: string
    ) => onInputChange?.(v),
    getOptionLabel: (o: SelectOption) => o.label,
    isOptionEqualToValue: (o: SelectOption, v: SelectOption) =>
      o.value === v.value,
    getOptionDisabled: (o: SelectOption) => !!o.disabled,
    disabled,
    loading,
    loadingText,
    noOptionsText,
    fullWidth,
    renderOption: optionRenderer,
    sx,
  } as const;

  const textField = (params: object) => (
    <TextField
      {...(params as React.ComponentProps<typeof TextField>)}
      name={name}
      label={label}
      required={required}
      error={error}
      helperText={helperText}
      size={size}
      placeholder={placeholder}
    />
  );

  if (multiple) {
    return (
      <Autocomplete
        {...commonProps}
        multiple
        value={multiValue}
        onChange={(_, newValue) =>
          onChange?.((newValue as SelectOption[]).map((o) => o.value))
        }
        renderInput={textField}
      />
    );
  }

  return (
    <Autocomplete
      {...commonProps}
      value={singleValue}
      onChange={(_, newValue) =>
        onChange?.((newValue as SelectOption | null)?.value ?? null)
      }
      renderInput={textField}
    />
  );
}

export default memo(CommonSelect);
