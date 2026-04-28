'use client';

import {
  Box,
  Card,
  CardContent,
  CardHeader,
  Chip,
  Divider,
  Grid,
  LinearProgress,
  Stack,
  Typography,
  alpha,
  useTheme,
} from '@mui/material';
import PageHeader from '@/components/layout/PageHeader';
import BackButton from '@/components/ui/BackButton';
import {
  DUMMY_PLAYERS,
  KYC_COLOR_MAP,
  AML_COLOR_MAP,
  STATUS_COLOR_MAP,
  fraudScoreColor,
} from '../data';
import type { Player } from '../data';
import { formatDate } from '@/utils';

interface InfoRowProps {
  label: string;
  value: React.ReactNode;
}

const InfoRow = ({ label, value }: InfoRowProps) => (
  <Box
    sx={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      py: 1,
      borderBottom: '1px solid',
      borderColor: 'divider',
      '&:last-child': { borderBottom: 'none' },
    }}
  >
    <Typography variant="body2" color="text.secondary" sx={{ minWidth: 140 }}>
      {label}
    </Typography>
    <Box sx={{ textAlign: 'right' }}>
      {typeof value === 'string' || typeof value === 'number' ? (
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {value || '—'}
        </Typography>
      ) : (
        value
      )}
    </Box>
  </Box>
);

interface SectionCardProps {
  title: string;
  icon: string;
  color: string;
  children: React.ReactNode;
}

const SectionCard = ({ title, icon, color, children }: SectionCardProps) => {
  const theme = useTheme();
  return (
    <Card
      sx={{
        boxShadow: 'none',
        border: `1px solid ${theme.palette.divider}`,
        borderRadius: 2,
        height: '100%',
      }}
    >
      <CardHeader
        avatar={
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: 1.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: alpha(color, 0.12),
              color,
              fontSize: 18,
            }}
          >
            <i className={icon} />
          </Box>
        }
        title={
          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
            {title}
          </Typography>
        }
        sx={{ pb: 0 }}
      />
      <CardContent>{children}</CardContent>
    </Card>
  );
};

interface PlayerDetailModuleProps {
  playerId: string;
}

const PlayerDetailModule = ({ playerId }: PlayerDetailModuleProps) => {
  const theme = useTheme();

  const player: Player | undefined = DUMMY_PLAYERS.find((p) => p.id === playerId);

  if (!player) {
    return (
      <Box
        sx={{
          height: '60vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 2,
        }}
      >
        <i
          className="ri-user-unfollow-line"
          style={{ fontSize: 48, color: theme.palette.text.disabled }}
        />
        <Typography variant="h6" color="text.secondary">
          Player not found
        </Typography>
        <BackButton />
      </Box>
    );
  }

  const kycColor = KYC_COLOR_MAP[player.kycStatus];
  const amlColor = AML_COLOR_MAP[player.amlRisk];
  const statusColor = STATUS_COLOR_MAP[player.accountStatus];
  const riskColor = fraudScoreColor(player.fraudScore);

  const riskColorHex = {
    success: theme.palette.success.main,
    warning: theme.palette.warning.main,
    error: theme.palette.error.main,
  }[riskColor];

  return (
    <>
      <PageHeader
        title={player.fullName}
        description={`${player.id} · ${player.brand} · ${player.currency}`}
        extra={
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <Chip
              label={player.accountStatus}
              color={statusColor}
              size="small"
              sx={{ fontWeight: 600 }}
            />
            <BackButton />
          </Stack>
        }
      />

      <Box sx={{ px: { xs: 2, md: 3 } }}>
        <Grid container spacing={2.5}>
          {/* Identity / KYC */}
          <Grid size={{ xs: 12, md: 6 }}>
            <SectionCard
              title="Identity & KYC"
              icon="ri-shield-user-line"
              color={theme.palette.primary.main}
            >
              <InfoRow label="Full Name" value={player.fullName} />
              <InfoRow label="Date of Birth" value={formatDate(player.dob) ?? '—'} />
              <InfoRow label="Nationality" value={player.nationality} />
              <InfoRow
                label="KYC Status"
                value={
                  <Chip
                    label={player.kycStatus}
                    color={kycColor}
                    size="small"
                    sx={{ fontWeight: 500 }}
                  />
                }
              />
              <InfoRow
                label="PEP Flag"
                value={
                  <Chip
                    label={player.pepFlag ? 'Yes' : 'No'}
                    color={player.pepFlag ? 'error' : 'success'}
                    size="small"
                    sx={{ fontWeight: 500 }}
                  />
                }
              />
            </SectionCard>
          </Grid>

          {/* Account */}
          <Grid size={{ xs: 12, md: 6 }}>
            <SectionCard
              title="Account"
              icon="ri-account-circle-line"
              color={theme.palette.info.main}
            >
              <InfoRow label="Player ID" value={player.id} />
              <InfoRow label="Email" value={player.email} />
              <InfoRow label="Phone" value={player.phone} />
              <InfoRow label="Brand" value={player.brand} />
              <InfoRow label="Language" value={player.language} />
              <InfoRow label="Currency" value={player.currency} />
              <InfoRow label="Registered" value={formatDate(player.registeredAt) ?? '—'} />
            </SectionCard>
          </Grid>

          {/* Wallet */}
          <Grid size={{ xs: 12, md: 6 }}>
            <SectionCard title="Wallet" icon="ri-wallet-3-line" color={theme.palette.success.main}>
              <InfoRow
                label="Real Balance"
                value={
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: 600, color: theme.palette.success.main }}
                  >
                    {player.currency}{' '}
                    {player.realBalance.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </Typography>
                }
              />
              <InfoRow
                label="Bonus Balance"
                value={
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: 600, color: theme.palette.warning.main }}
                  >
                    {player.currency}{' '}
                    {player.bonusBalance.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </Typography>
                }
              />
              <Divider sx={{ my: 1.5 }} />
              <InfoRow
                label="Total"
                value={
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    {player.currency}{' '}
                    {(player.realBalance + player.bonusBalance).toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </Typography>
                }
              />
            </SectionCard>
          </Grid>

          {/* Risk */}
          <Grid size={{ xs: 12, md: 6 }}>
            <SectionCard
              title="Risk & Compliance"
              icon="ri-radar-line"
              color={theme.palette.error.main}
            >
              <InfoRow
                label="AML Risk Level"
                value={
                  <Chip
                    label={player.amlRisk}
                    color={amlColor}
                    size="small"
                    sx={{ fontWeight: 500 }}
                  />
                }
              />
              <InfoRow
                label="Account Status"
                value={
                  <Chip
                    label={player.accountStatus}
                    color={statusColor}
                    size="small"
                    sx={{ fontWeight: 500 }}
                  />
                }
              />
              <Box sx={{ mt: 2 }}>
                <Stack
                  direction="row"
                  sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 0.75 }}
                >
                  <Typography variant="body2" color="text.secondary">
                    Fraud Score
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700, color: riskColorHex }}>
                    {player.fraudScore} / 100
                  </Typography>
                </Stack>
                <LinearProgress
                  variant="determinate"
                  value={player.fraudScore}
                  color={riskColor}
                  sx={{ height: 8, borderRadius: 4 }}
                />
                <Typography
                  variant="caption"
                  color="text.disabled"
                  sx={{ mt: 0.5, display: 'block' }}
                >
                  {riskColor === 'success' && 'Low risk — no immediate action required'}
                  {riskColor === 'warning' && 'Medium risk — monitor activity closely'}
                  {riskColor === 'error' && 'High risk — manual review recommended'}
                </Typography>
              </Box>
            </SectionCard>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default PlayerDetailModule;
