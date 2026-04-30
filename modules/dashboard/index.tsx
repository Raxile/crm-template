'use client';

import { Box, Grid, Typography, Button, Chip } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import PeopleIcon from '@mui/icons-material/People';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
import SpeedIcon from '@mui/icons-material/Speed';

import KpiCard from './components/KpiCard';
import RevenueChart from './components/RevenueChart';
import PlayerSegmentsChart from './components/PlayerSegmentsChart';
import GameRevenueChart from './components/GameRevenueChart';
import RecentTransactions from './components/RecentTransactions';
import TopPlayers from './components/TopPlayers';
import GeographicBreakdown from './components/GeographicBreakdown';
import ActiveCampaigns from './components/ActiveCampaigns';
import RiskAlerts from './components/RiskAlerts';
import { kpiData } from './data';

const kpis = [
  { key: 'ggr', Icon: AttachMoneyIcon, color: '#6C63FF' },
  { key: 'activePlayers', Icon: PeopleIcon, color: '#00D4AA' },
  { key: 'deposits', Icon: AccountBalanceWalletIcon, color: '#29B6F6' },
  { key: 'withdrawals', Icon: TrendingDownIcon, color: '#FF4560' },
  { key: 'bonusCost', Icon: CardGiftcardIcon, color: '#FFB300' },
  { key: 'rtp', Icon: SpeedIcon, color: '#AB47BC' },
] as const;

export default function DashBoard() {
  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          mb: 3,
          flexWrap: 'wrap',
          gap: 2,
        }}
      >
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              Dashboard
            </Typography>
            <Chip
              icon={
                <FiberManualRecordIcon
                  sx={{ fontSize: '10px !important', color: '#00E676 !important' }}
                />
              }
              label="Live"
              size="small"
              sx={{
                height: 22,
                fontSize: '0.7rem',
                fontWeight: 700,
                bgcolor: 'rgba(0,230,118,0.12)',
                color: '#00E676',
                border: '1px solid rgba(0,230,118,0.25)',
              }}
            />
          </Box>
          <Typography variant="body2" color="text.secondary">
            April 2026 · iGaming &amp; FinTech CRM Overview
          </Typography>
        </Box>
        <Button
          startIcon={<RefreshIcon />}
          variant="outlined"
          size="small"
          sx={{ alignSelf: 'flex-start' }}
        >
          Refresh
        </Button>
      </Box>

      {/* KPI Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {kpis.map(({ key, Icon, color }) => {
          const d = kpiData[key as keyof typeof kpiData];
          return (
            <Grid key={key} size={{ xs: 6, sm: 4, lg: 2 }}>
              <KpiCard
                label={d.label}
                value={d.value}
                prev={d.prev}
                unit={d.unit}
                Icon={Icon}
                color={color}
              />
            </Grid>
          );
        })}
      </Grid>

      {/* Revenue Chart + Player Segments */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <RevenueChart />
        </Grid>
        <Grid size={{ xs: 12, lg: 4 }}>
          <PlayerSegmentsChart />
        </Grid>
      </Grid>

      {/* Game Revenue + Active Campaigns + Risk Alerts */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, md: 5 }}>
          <GameRevenueChart />
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <ActiveCampaigns />
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <GeographicBreakdown />
        </Grid>
      </Grid>

      {/* Recent Transactions */}
      <Box sx={{ mb: 3 }}>
        <RecentTransactions />
      </Box>

      {/* Top Players + Risk Alerts */}
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <TopPlayers />
        </Grid>
        <Grid size={{ xs: 12, lg: 4 }}>
          <RiskAlerts />
        </Grid>
      </Grid>
    </Box>
  );
}
