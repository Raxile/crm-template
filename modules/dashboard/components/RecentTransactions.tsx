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
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { recentTransactions } from '../data';

const typeColors: Record<string, 'primary' | 'success' | 'info' | 'default'> = {
  Deposit: 'success',
  Withdrawal: 'primary',
  Bonus: 'info',
};

const statusConfig: Record<
  string,
  { color: 'success' | 'warning' | 'error' | 'default'; label: string }
> = {
  Completed: { color: 'success', label: 'Completed' },
  Pending: { color: 'warning', label: 'Pending' },
  Flagged: { color: 'error', label: 'Flagged' },
  Review: { color: 'warning', label: 'In Review' },
};

const riskColors: Record<string, string> = {
  Low: '#00E676',
  Medium: '#FFB300',
  High: '#FF4560',
};

export default function RecentTransactions() {
  return (
    <Card>
      <CardContent>
        <Box
          sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5 }}
        >
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Recent Transactions
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Live feed — last 2 hours
            </Typography>
          </Box>
          <Button
            size="small"
            endIcon={<ArrowForwardIcon />}
            variant="outlined"
            sx={{ fontSize: '0.75rem' }}
          >
            View All
          </Button>
        </Box>

        <Box sx={{ overflow: 'auto' }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Player</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Method</TableCell>
                <TableCell align="right">Amount</TableCell>
                <TableCell>Risk</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Time</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {recentTransactions.map((tx) => (
                <TableRow key={tx.id} hover>
                  <TableCell>
                    <Typography
                      variant="caption"
                      sx={{ fontFamily: 'monospace', color: 'text.secondary' }}
                    >
                      {tx.id}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Avatar sx={{ width: 28, height: 28, fontSize: '0.7rem' }}>
                        {tx.player
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </Avatar>
                      <Typography variant="caption" sx={{ fontWeight: 600 }}>
                        {tx.player}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={tx.type}
                      color={typeColors[tx.type] ?? 'default'}
                      size="small"
                      sx={{ fontSize: '0.7rem' }}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="caption" color="text.secondary">
                      {tx.method}
                    </Typography>
                  </TableCell>
                  <TableCell align="right">
                    <Typography
                      variant="caption"
                      sx={{
                        fontWeight: 700,
                        color: tx.type === 'Withdrawal' ? 'error.main' : 'success.main',
                      }}
                    >
                      {tx.type === 'Withdrawal' ? '-' : '+'}${tx.amount.toLocaleString()}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Box
                        sx={{
                          width: 7,
                          height: 7,
                          borderRadius: '50%',
                          background: riskColors[tx.risk],
                        }}
                      />
                      <Typography
                        variant="caption"
                        sx={{ color: riskColors[tx.risk], fontWeight: 600 }}
                      >
                        {tx.risk}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={statusConfig[tx.status]?.label ?? tx.status}
                      color={statusConfig[tx.status]?.color ?? 'default'}
                      size="small"
                      sx={{ fontSize: '0.7rem' }}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="caption" color="text.secondary">
                      {tx.time}
                    </Typography>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </CardContent>
    </Card>
  );
}
