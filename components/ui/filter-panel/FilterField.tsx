'use client';

import {
  Autocomplete,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormGroup,
  FormLabel,
  TextField,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import type { FilterFieldConfig, FilterValue, SelectOption } from './types';

interface FilterFieldProps {
  config: FilterFieldConfig;
  value: FilterValue;
  onChange: (value: FilterValue) => void;
}

export default function FilterField({ config, value, onChange }: Readonly<FilterFieldProps>) {
  const { label, type, options = [], placeholder } = config;

  switch (type) {
    case 'text':
      return (
        <TextField
          fullWidth
          size="small"
          label={label}
          placeholder={placeholder}
          value={typeof value === 'string' ? value : ''}
          onChange={(e) => onChange(e.target.value || null)}
        />
      );

    case 'number':
      return (
        <TextField
          fullWidth
          size="small"
          type="number"
          label={label}
          placeholder={placeholder}
          value={typeof value === 'number' ? value : ''}
          onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))}
        />
      );

    case 'select': {
      const selected = options.find((o) => o.value === (value as string)) ?? null;
      return (
        <Autocomplete<SelectOption>
          options={options}
          value={selected}
          onChange={(_, v) => onChange(v?.value ?? null)}
          getOptionLabel={(o) => o.label}
          isOptionEqualToValue={(o, v) => o.value === v.value}
          size="small"
          renderInput={(params) => (
            <TextField {...params} label={label} placeholder={placeholder} />
          )}
        />
      );
    }

    case 'date': {
      const dateVal = typeof value === 'string' && value ? dayjs(value) : null;
      return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            label={label}
            value={dateVal}
            onChange={(v) => onChange(v?.isValid() ? v.toISOString() : null)}
            slotProps={{ textField: { fullWidth: true, size: 'small' } }}
          />
        </LocalizationProvider>
      );
    }

    case 'checkbox': {
      const selected = Array.isArray(value) ? value : [];
      return (
        <FormControl component="fieldset" fullWidth>
          <FormLabel
            component="legend"
            sx={{ fontSize: '0.8125rem', fontWeight: 600, mb: 0.75, color: 'text.primary' }}
          >
            {label}
          </FormLabel>
          <FormGroup>
            {options.map((opt) => (
              <FormControlLabel
                key={opt.value}
                control={
                  <Checkbox
                    size="small"
                    checked={selected.includes(opt.value)}
                    onChange={(e) => {
                      const next = e.target.checked
                        ? [...selected, opt.value]
                        : selected.filter((v) => v !== opt.value);
                      onChange(next.length > 0 ? next : null);
                    }}
                    sx={{ py: 0.5 }}
                  />
                }
                label={opt.label}
                sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.875rem' } }}
              />
            ))}
          </FormGroup>
        </FormControl>
      );
    }

    default:
      return null;
  }
}
