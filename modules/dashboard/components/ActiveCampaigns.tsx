'use client';
import type { ReactNode, ReactElement } from 'react';
import { Box, Card, CardContent, Typography, Chip, LinearProgress, Button } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import EmailIcon from '@mui/icons-material/Email';
import SmsIcon from '@mui/icons-material/Sms';
import NotificationsIcon from '@mui/icons-material/Notifications';
import { activeCampaigns } from '../data';
const typeIcons: Record<string, ReactNode> = {
  Email: <EmailIcon sx={{ fontSize: 14 }} />,
  SMS: <SmsIcon sx={{ fontSize: 14 }} />,
  Push: <NotificationsIcon sx={{ fontSize: 14 }} />,
};
export default function ActiveCampaigns() {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box
          sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5 }}
        >
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Active Campaigns
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Performance overview
            </Typography>
          </Box>
          <Button
            size="small"
            endIcon={<ArrowForwardIcon />}
            variant="outlined"
            sx={{ fontSize: '0.75rem' }}
          >
            All
          </Button>
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {activeCampaigns.map((c) => {
            const convRate = ((c.conversions / c.reach) * 100).toFixed(1);
            return (
              <Box
                key={c.name}
                sx={{
                  p: 1.5,
                  borderRadius: 2,
                  border: '1px solid',
                  borderColor: 'border.subtle',
                  '&:hover': { borderColor: 'border.default' },
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    mb: 1,
                  }}
                >
                  <Box>
                    <Typography variant="caption" sx={{ fontWeight: 700, display: 'block' }}>
                      {c.name}
                    </Typography>
                    <Chip
                      icon={typeIcons[c.type] as ReactElement}
                      label={c.type}
                      size="small"
                      sx={{ fontSize: '0.66rem', height: 20, mt: 0.4 }}
                    />
                  </Box>
                  <Box sx={{ textAlign: 'right' }}>
                    <Typography
                      variant="caption"
                      color="success.main"
                      sx={{ fontWeight: 700, display: 'block' }}
                    >
                      ROI {c.roi}%
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      ${c.cost.toLocaleString()}
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.6 }}>
                  <Typography variant="caption" color="text.secondary">
                    Conv. rate: <strong>{convRate}%</strong>
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {c.conversions.toLocaleString()} / {c.reach.toLocaleString()}
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={parseFloat(convRate)}
                  color="primary"
                  sx={{ height: 4, borderRadius: 4 }}
                />
              </Box>
            );
          })}
        </Box>
      </CardContent>
    </Card>
  );
}
