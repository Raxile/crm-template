'use client';

import { Box, Card, CardContent, Typography, useTheme } from '@mui/material';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { playerSegments } from '../data';

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; payload: { color: string } }>;
}) {
  const theme = useTheme();
  if (!active || !payload?.length) return null;
  const p = payload[0];
  if (!p) return null;
  const total = playerSegments.reduce((s, x) => s + x.value, 0);
  return (
    <Box
      sx={{
        background: theme.palette.surface.overlay,
        border: `1px solid ${theme.palette.border.default}`,
        borderRadius: 2,
        p: 1.5,
      }}
    >
      <Typography
        variant="caption"
        sx={{ color: p.payload.color, fontWeight: 700, display: 'block' }}
      >
        {p.name}
      </Typography>
      <Typography variant="caption" color="text.secondary">
        {p.value.toLocaleString()} players &nbsp;
        <Typography component="span" variant="caption" sx={{ fontWeight: 700 }}>
          ({((p.value / total) * 100).toFixed(1)}%)
        </Typography>
      </Typography>
    </Box>
  );
}

export default function PlayerSegmentsChart() {
  const total = playerSegments.reduce((s, x) => s + x.value, 0);

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
          Player Segments
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Total: {total.toLocaleString()} players
        </Typography>

        <Box sx={{ position: 'relative', height: 220, mt: 1 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={playerSegments}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={95}
                paddingAngle={3}
                dataKey="value"
              >
                {playerSegments.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <Box
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center',
              pointerEvents: 'none',
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: 700 }}>
              {(total / 1000).toFixed(1)}K
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Players
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0.5, mt: 1 }}>
          {playerSegments.map((seg) => (
            <Box key={seg.name} sx={{ display: 'flex', alignItems: 'center', gap: 0.75, py: 0.3 }}>
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: seg.color,
                  flexShrink: 0,
                }}
              />
              <Typography variant="caption" color="text.secondary" noWrap>
                {seg.name}
              </Typography>
              <Typography variant="caption" sx={{ fontWeight: 700, ml: 'auto' }}>
                {seg.value.toLocaleString()}
              </Typography>
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
}
