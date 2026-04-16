"use client";

import React from "react";
import { DateTimePicker as MuiDateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { useTheme } from "@mui/material/styles";
import dayjs, { Dayjs } from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

// ─── Types ────────────────────────────────────────────────────────────────────

export interface DateTimePickerProps {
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
  minDateTime?: string;
  maxDateTime?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

const DateTimePicker: React.FC<DateTimePickerProps> = ({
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
  format = "YYYY-MM-DD HH:mm",
  minDateTime,
  maxDateTime,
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

  const dateTimeValue: Dayjs | null = value ? dayjs(value) : null;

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
      <MuiDateTimePicker
        closeOnSelect={false}
        label={label}
        value={dateTimeValue}
        onChange={handleChange}
        disabled={disabled}
        format={format}
        minDateTime={minDateTime ? dayjs(minDateTime) : undefined}
        maxDateTime={maxDateTime ? dayjs(maxDateTime) : undefined}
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

export default DateTimePicker;
