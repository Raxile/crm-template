'use client';

import { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  ToggleButtonGroup,
  ToggleButton,
  useTheme,
} from '@mui/material';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { revenueData } from '../data';

const fmt = (v: number) => `$${(v / 1000).toFixed(0)}K`;

const ranges: Record<string, number> = { '7D': 7, '14D': 14, '30D': 30 };

interface TooltipPayload {
  color: string;
  name: string;
  value: number;
}

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string;
}) {
  const theme = useTheme();
  if (!active || !payload?.length) return null;
  return (
    <Box
      sx={{
        background: theme.palette.surface.overlay,
        border: `1px solid ${theme.palette.border.default}`,
        borderRadius: 2,
        p: 1.5,
        minWidth: 180,
      }}
    >
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
        {label}
      </Typography>
      {payload.map((p) => (
        <Box
          key={p.name}
          sx={{ display: 'flex', justifyContent: 'space-between', gap: 3, mb: 0.3 }}
        >
          <Typography variant="caption" sx={{ color: p.color, fontWeight: 600 }}>
            {p.name}
          </Typography>
          <Typography variant="caption" sx={{ fontWeight: 700 }}>
            {p.name === 'Players' ? p.value.toLocaleString() : fmt(p.value)}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}

export default function RevenueChart() {
  const theme = useTheme();
  const [range, setRange] = useState('30D');
  const data = revenueData.slice(-(ranges[range] ?? 30));

  const [c0 = '#6C63FF', c1 = '#00D4AA', c2 = '#FF4560'] = theme.palette.chartColors;

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box
          sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5 }}
        >
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Revenue Trend
            </Typography>
            <Typography variant="caption" color="text.secondary">
              GGR, Deposits & Bonus Cost
            </Typography>
          </Box>
          <ToggleButtonGroup
            value={range}
            exclusive
            onChange={(_, v) => v && setRange(v)}
            size="small"
            sx={{
              '& .MuiToggleButton-root': { px: 1.5, py: 0.5, fontSize: '0.72rem', fontWeight: 600 },
            }}
          >
            {Object.keys(ranges).map((r) => (
              <ToggleButton key={r} value={r}>
                {r}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        </Box>

        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="gradGgr" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={c0} stopOpacity={0.25} />
                <stop offset="95%" stopColor={c0} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradDeposits" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={c1} stopOpacity={0.2} />
                <stop offset="95%" stopColor={c1} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradBonus" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={c2} stopOpacity={0.2} />
                <stop offset="95%" stopColor={c2} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={theme.palette.border.subtle}
              vertical={false}
            />
            <XAxis
              dataKey="date"
              tick={{ fill: theme.palette.text.secondary, fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              interval={Math.floor(data.length / 6)}
            />
            <YAxis
              tickFormatter={fmt}
              tick={{ fill: theme.palette.text.secondary, fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={52}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: 12, paddingTop: 12 }}
              formatter={(name) => (
                <span style={{ color: theme.palette.text.secondary }}>{name}</span>
              )}
            />
            <Area
              type="monotone"
              dataKey="deposits"
              name="Deposits"
              stroke={c1}
              fill="url(#gradDeposits)"
              strokeWidth={2}
              dot={false}
            />
            <Area
              type="monotone"
              dataKey="ggr"
              name="GGR"
              stroke={c0}
              fill="url(#gradGgr)"
              strokeWidth={2.5}
              dot={false}
            />
            <Area
              type="monotone"
              dataKey="bonus"
              name="Bonus Cost"
              stroke={c2}
              fill="url(#gradBonus)"
              strokeWidth={1.5}
              dot={false}
              strokeDasharray="4 2"
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
