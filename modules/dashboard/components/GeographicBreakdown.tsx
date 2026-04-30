'use client';
import { Box, Card, CardContent, Typography, LinearProgress } from '@mui/material';
import { geoData } from '../data';
const fmt = (v: number) => `$${(v / 1000).toFixed(1)}K`;
const COLORS = [
  'hsl(264,70%,60%)',
  'hsl(174,70%,60%)',
  'hsl(4,70%,60%)',
  'hsl(0,70%,60%)',
  'hsl(200,70%,60%)',
  'hsl(150,70%,60%)',
  'hsl(280,70%,60%)',
];
export default function GeographicBreakdown() {
  const max = Math.max(...geoData.map((g) => g.share));
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
          Revenue by Region
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2.5 }}>
          Geographic distribution
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {geoData.map((geo, i) => (
            <Box key={geo.country}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 0.6,
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                  <Typography variant="body2">{geo.flag}</Typography>
                  <Typography variant="caption" sx={{ fontWeight: 600 }}>
                    {geo.country}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Typography variant="caption" color="text.secondary">
                    {fmt(geo.revenue)}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ fontWeight: 700, minWidth: 36, textAlign: 'right' }}
                  >
                    {geo.share}%
                  </Typography>
                </Box>
              </Box>
              <LinearProgress
                variant="determinate"
                value={(geo.share / max) * 100}
                sx={{
                  height: 6,
                  borderRadius: 8,
                  backgroundColor: 'rgba(255,255,255,0.06)',
                  '& .MuiLinearProgress-bar': { backgroundColor: COLORS[i] },
                }}
              />
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
}
