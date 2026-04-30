'use client';

import { Box, Card, CardContent, Typography, useTheme } from '@mui/material';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';
import { gameData } from '../data';

const fmt = (v: number) => `$${(v / 1000).toFixed(0)}K`;

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload: (typeof gameData)[0]; value: number }>;
}) {
  const theme = useTheme();
  if (!active || !payload?.length) return null;
  const p = payload[0];
  if (!p) return null;
  return (
    <Box
      sx={{
        background: theme.palette.surface.overlay,
        border: `1px solid ${theme.palette.border.default}`,
        borderRadius: 2,
        p: 1.5,
        minWidth: 160,
      }}
    >
      <Typography
        variant="caption"
        sx={{ color: p.payload.color, fontWeight: 700, display: 'block', mb: 0.5 }}
      >
        {p.payload.name}
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
        Revenue: <strong>{fmt(p.value)}</strong>
      </Typography>
      <Typography variant="caption" color="text.secondary">
        Players: <strong>{p.payload.players.toLocaleString()}</strong>
      </Typography>
    </Box>
  );
}

export default function GameRevenueChart() {
  const theme = useTheme();

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
          Game Performance
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
          Revenue by game category
        </Typography>

        <ResponsiveContainer width="100%" height={260}>
          <BarChart
            data={gameData}
            layout="vertical"
            margin={{ top: 0, right: 16, left: 0, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={theme.palette.border.subtle}
              horizontal={false}
            />
            <XAxis
              type="number"
              tickFormatter={fmt}
              tick={{ fill: theme.palette.text.secondary, fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              type="category"
              dataKey="name"
              tick={{ fill: theme.palette.text.secondary, fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={80}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: theme.palette.action.hover }} />
            <Bar dataKey="revenue" radius={[0, 6, 6, 0]} maxBarSize={24}>
              {gameData.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
