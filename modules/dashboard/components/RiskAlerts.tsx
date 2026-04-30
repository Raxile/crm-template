'use client';
import { Box, Card, CardContent, Typography, Alert, Button, Chip } from '@mui/material';
import SecurityIcon from '@mui/icons-material/Security';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import GavelIcon from '@mui/icons-material/Gavel';
const alerts = [
  {
    id: 1,
    type: 'error',
    icon: <SecurityIcon sx={{ fontSize: 16 }} />,
    title: 'AML Alert',
    message: 'TXN-98416: Unusual crypto deposit ($15K) from new player. Requires manual review.',
    time: '48 min ago',
    tag: 'AML',
  },
  {
    id: 2,
    type: 'warning',
    icon: <WarningAmberIcon sx={{ fontSize: 16 }} />,
    title: 'Bonus Abuse Detected',
    message: '3 accounts suspected of coordinated bonus abuse via same IP range.',
    time: '2h ago',
    tag: 'Bonus',
  },
  {
    id: 3,
    type: 'warning',
    icon: <GavelIcon sx={{ fontSize: 16 }} />,
    title: 'KYC Expiry',
    message: '12 VIP players have expired KYC documents due for renewal this week.',
    time: '4h ago',
    tag: 'KYC',
  },
  {
    id: 4,
    type: 'info',
    icon: <SecurityIcon sx={{ fontSize: 16 }} />,
    title: 'Login Anomaly',
    message: 'Carlos Lopez logged in from a new country (BR). Account activity flagged.',
    time: '35 min ago',
    tag: 'Fraud',
  },
];
const tagColors: Record<string, 'error' | 'warning' | 'info' | 'default'> = {
  AML: 'error',
  Bonus: 'warning',
  KYC: 'warning',
  Fraud: 'info',
};
export default function RiskAlerts() {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Risk Alerts
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {alerts.length} active alerts
            </Typography>
          </Box>
          <Button size="small" variant="outlined" color="error" sx={{ fontSize: '0.72rem' }}>
            View Queue
          </Button>
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          {alerts.map((a) => (
            <Alert
              key={a.id}
              severity={a.type as 'error' | 'warning' | 'info'}
              icon={a.icon}
              sx={{ py: 0.8, px: 1.5, '& .MuiAlert-message': { width: '100%' } }}
            >
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 0.3,
                }}
              >
                <Typography variant="caption" sx={{ fontWeight: 700 }}>
                  {a.title}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                  <Chip
                    label={a.tag}
                    color={tagColors[a.tag]}
                    size="small"
                    sx={{ height: 18, fontSize: '0.62rem' }}
                  />
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ whiteSpace: 'nowrap' }}
                  >
                    {a.time}
                  </Typography>
                </Box>
              </Box>
              <Typography variant="caption" color="text.secondary">
                {a.message}
              </Typography>
            </Alert>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
}
