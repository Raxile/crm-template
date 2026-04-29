'use client';

import { useEffect, useLayoutEffect, useRef, useState, useCallback } from 'react';
import { Close, Search } from '@mui/icons-material';
import { Grow, IconButton, InputAdornment, TextField, Tooltip, useTheme } from '@mui/material';
import type { SearchInputProps } from './types/data-toolbar';

const SearchInput: React.FC<SearchInputProps> = ({ value, onChange }) => {
  const theme = useTheme();
  const [expanded, setExpanded] = useState(!!value);
  const [local, setLocal] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);

  const onChangeRef = useRef(onChange);
  useLayoutEffect(() => {
    onChangeRef.current = onChange;
  });

  useEffect(() => {
    const t = setTimeout(() => onChangeRef.current(local), 300);
    return () => clearTimeout(t);
  }, [local]); // intentionally omits onChange — use ref above

  const expand = () => {
    setExpanded(true);
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const collapse = () => {
    if (!local) setExpanded(false);
  };

  const clear = useCallback(() => {
    setLocal('');
    onChangeRef.current('');
    setExpanded(false);
  }, []);

  if (!expanded) {
    return (
      <Tooltip title="Search" arrow enterDelay={300}>
        <IconButton
          size="small"
          onClick={expand}
          sx={{
            borderRadius: '8px',
            color: theme.palette.text.secondary,
            '&:hover': { backgroundColor: theme.palette.action.hover },
          }}
        >
          <Search sx={{ fontSize: 18 }} />
        </IconButton>
      </Tooltip>
    );
  }

  return (
    <Grow in>
      <TextField
        inputRef={inputRef}
        size="small"
        placeholder="Search…"
        value={local}
        onChange={(e) => setLocal(e.target.value)}
        onBlur={collapse}
        onKeyDown={(e) => e.key === 'Escape' && clear()}
        sx={{
          width: 200,
          '& .MuiOutlinedInput-root': { borderRadius: '8px', fontSize: '0.8125rem', height: 32 },
        }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <Search sx={{ fontSize: 16, color: theme.palette.text.secondary }} />
              </InputAdornment>
            ),
            endAdornment: local ? (
              <InputAdornment position="end">
                <IconButton size="small" onClick={clear} edge="end" tabIndex={-1}>
                  <Close sx={{ fontSize: 14 }} />
                </IconButton>
              </InputAdornment>
            ) : undefined,
          },
        }}
      />
    </Grow>
  );
};

export default SearchInput;
