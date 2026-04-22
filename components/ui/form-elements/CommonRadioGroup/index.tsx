"use client";

import { memo, useCallback } from "react";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import FormHelperText from "@mui/material/FormHelperText";
import { useTheme } from "@mui/material/styles";
import type { CommonRadioGroupProps } from "./types";

function CommonRadioGroup({
  name,
  label,
  options,
  value,
  onChange,
  onBlur,
  row = false,
  required = false,
  disabled = false,
  error = false,
  helperText,
  size = "small",
  sx,
}: Readonly<CommonRadioGroupProps>) {
  const theme = useTheme();

  const handleChange = useCallback(
    (_: React.ChangeEvent<HTMLInputElement>, val: string) => {
      onChange?.(val);
    },
    [onChange]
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

      <RadioGroup
        name={name}
        value={value ?? ""}
        onChange={handleChange}
        onBlur={onBlur}
        row={row}
        sx={{ gap: row ? 1 : 0 }}
      >
        {options.map((opt) => (
          <FormControlLabel
            key={opt.value}
            value={opt.value}
            disabled={opt.disabled || disabled}
            control={<Radio size={size} />}
            label={opt.label}
            sx={{
              "& .MuiFormControlLabel-label": {
                fontSize: "0.875rem",
                color: theme.palette.text.primary,
              },
            }}
          />
        ))}
      </RadioGroup>

      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
}

export default memo(CommonRadioGroup);
