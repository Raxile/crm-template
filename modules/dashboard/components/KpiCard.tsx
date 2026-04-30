'use client';

import { Box, Card, CardContent, Typography, Chip } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import type { ComponentType } from 'react';
import type { SvgIconProps } from '@mui/material';

interface KpiCardProps {
  label: string;
  value: number;
  prev: number;
  unit: string;
  Icon: ComponentType<SvgIconProps>;
  color: string;
  formatter?: (v: number) => string;
}

function pct(value: number, prev: number) {
  return (((value - prev) / prev) * 100).toFixed(1);
}

function fmt(value: number, unit: string, formatter?: (v: number) => string) {
  if (formatter) return formatter(value);
  if (unit === '$') {
    if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(2)}M`;
    if (value >= 1_000) return `$${(value / 1_000).toFixed(1)}K`;
    return `$${value}`;
  }
  if (unit === '%') return `${value}%`;
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return `${value}`;
}

export default function KpiCard({
  label,
  value,
  prev,
  unit,
  Icon,
  color,
  formatter,
}: KpiCardProps) {
  const change = parseFloat(pct(value, prev));
  const isUp = change >= 0;

  return (
    <Card
      sx={{
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: color,
          borderRadius: '14px 14px 0 0',
        },
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Box
          sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}
        >
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: 2.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: `${color}1A`,
              border: `1px solid ${color}30`,
            }}
          >
            <Icon sx={{ color, fontSize: 22 }} />
          </Box>
          <Chip
            size="small"
            icon={
              isUp ? (
                <TrendingUpIcon sx={{ fontSize: '14px !important' }} />
              ) : (
                <TrendingDownIcon sx={{ fontSize: '14px !important' }} />
              )
            }
            label={`${isUp ? '+' : ''}${change}%`}
            color={isUp ? 'success' : 'error'}
            sx={{ height: 24, fontSize: '0.72rem', fontWeight: 700 }}
          />
        </Box>

        <Typography variant="h4" sx={{ fontWeight: 700, lineHeight: 1.1, mb: 0.5 }}>
          {fmt(value, unit, formatter)}
        </Typography>

        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1.5 }}>
          {label}
        </Typography>

        <Typography variant="caption" color="text.secondary">
          vs last month:{' '}
          <Typography
            component="span"
            variant="caption"
            sx={{ color: isUp ? 'success.main' : 'error.main', fontWeight: 600 }}
          >
            {fmt(prev, unit, formatter)}
          </Typography>
        </Typography>
      </CardContent>
    </Card>
  );
}
