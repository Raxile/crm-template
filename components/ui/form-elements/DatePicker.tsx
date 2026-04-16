"use client";

import React from "react";
import { DatePicker as MuiDatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { useTheme } from "@mui/material/styles";
import dayjs, { Dayjs } from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

// ─── Types ────────────────────────────────────────────────────────────────────

export interface DatePickerProps {
  name: string;
  label?: string;
  value?: string;
  onChange?: (event: { target: { name: string; value: string } }) => void;
  error?: boolean;
  helperText?: string;
  required?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  variant?: "outlined" | "filled" | "standard";
  size?: "small" | "medium";
  placeholder?: string;
  format?: string;
  minDate?: string;
  maxDate?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

const DatePicker: React.FC<DatePickerProps> = ({
  name,
  label,
  value,
  onChange,
  error = false,
  helperText,
  required = false,
  disabled = false,
  fullWidth = true,
  variant = "outlined",
  size = "small",
  placeholder,
  format = "YYYY-MM-DD",
  minDate,
  maxDate,
}) => {
  const theme = useTheme();

  const inputStyles = {
    "& .MuiOutlinedInput-root": {
      color: theme.palette.text.primary,
      "& fieldset": {
        borderColor: error ? theme.palette.error.main : theme.palette.divider,
      },
      "&:hover fieldset": {
        borderColor: error
          ? theme.palette.error.main
          : theme.palette.text.secondary,
      },
      "&.Mui-focused fieldset": {
        borderColor: error
          ? theme.palette.error.main
          : theme.palette.primary.main,
      },
      "&.Mui-disabled fieldset": {
        borderColor: theme.palette.action.disabled,
      },
    },
    "& .MuiInputLabel-root": {
      color: theme.palette.text.secondary,
      "&.Mui-focused": {
        color: error ? theme.palette.error.main : theme.palette.primary.main,
      },
    },
    "& .MuiFormHelperText-root": {
      color: error ? theme.palette.error.main : theme.palette.text.secondary,
    },
  };

  const dateValue: Dayjs | null = value ? dayjs(value) : null;

  const handleChange = (newValue: Dayjs | null) => {
    if (onChange) {
      let formattedValue = "";
      if (newValue && newValue.isValid()) {
        formattedValue = newValue.utc().toISOString();
      }
      onChange({ target: { name, value: formattedValue } });
    }
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <MuiDatePicker
        label={label}
        value={dateValue}
        onChange={handleChange}
        disabled={disabled}
        format={format}
        minDate={minDate ? dayjs(minDate) : undefined}
        maxDate={maxDate ? dayjs(maxDate) : undefined}
        slotProps={{
          textField: {
            name,
            required,
            fullWidth,
            variant,
            size,
            placeholder,
            error: !!error,
            helperText: error ? helperText : helperText,
            sx: inputStyles,
          },
        }}
      />
    </LocalizationProvider>
  );
};

export default DatePicker;
