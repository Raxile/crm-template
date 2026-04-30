'use client';

import {
  Box,
  Card,
  CardContent,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Chip,
  Avatar,
  Button,
} from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import TrendingFlatIcon from '@mui/icons-material/TrendingFlat';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { topPlayers } from '../data';

const segmentColors: Record<string, 'primary' | 'secondary' | 'default'> = {
  VIP: 'primary',
  'High Value': 'secondary',
};

const TrendIcon = ({ trend }: { trend: string }) => {
  if (trend === 'up') return <TrendingUpIcon sx={{ fontSize: 16, color: 'success.main' }} />;
  if (trend === 'down') return <TrendingDownIcon sx={{ fontSize: 16, color: 'error.main' }} />;
  return <TrendingFlatIcon sx={{ fontSize: 16, color: 'text.secondary' }} />;
};

export default function TopPlayers() {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box
          sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5 }}
        >
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Top Players
            </Typography>
            <Typography variant="caption" color="text.secondary">
              By GGR — this month
            </Typography>
          </Box>
          <Button
            size="small"
            endIcon={<ArrowForwardIcon />}
            variant="outlined"
            sx={{ fontSize: '0.75rem' }}
          >
            All Players
          </Button>
        </Box>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell sx={{ width: 36 }}>#</TableCell>
              <TableCell>Player</TableCell>
              <TableCell>Segment</TableCell>
              <TableCell align="right">GGR</TableCell>
              <TableCell align="right">Deposits</TableCell>
              <TableCell align="center">Trend</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {topPlayers.map((p) => (
              <TableRow key={p.rank} hover>
                <TableCell>
                  <Typography
                    variant="caption"
                    sx={{
                      fontWeight: 700,
                      color:
                        p.rank === 1
                          ? '#FFB300'
                          : p.rank === 2
                            ? '#9AA6C0'
                            : p.rank === 3
                              ? '#CD7F32'
                              : 'text.secondary',
                    }}
                  >
                    {p.rank}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Avatar sx={{ width: 30, height: 30, fontSize: '0.72rem' }}>
                      {p.player
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </Avatar>
                    <Box>
                      <Typography variant="caption" sx={{ fontWeight: 600, display: 'block' }}>
                        {p.player}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {p.country} · {p.sessions} sessions
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  <Chip
                    label={p.segment}
                    color={segmentColors[p.segment] ?? 'default'}
                    size="small"
                    sx={{ fontSize: '0.68rem' }}
                  />
                </TableCell>
                <TableCell align="right">
                  <Typography variant="caption" sx={{ fontWeight: 700 }} color="success.main">
                    ${p.ggr.toLocaleString()}
                  </Typography>
                </TableCell>
                <TableCell align="right">
                  <Typography variant="caption" color="text.secondary">
                    ${p.deposits.toLocaleString()}
                  </Typography>
                </TableCell>
                <TableCell align="center">
                  <TrendIcon trend={p.trend} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
