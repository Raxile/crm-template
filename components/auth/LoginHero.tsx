'use client';

import { Box, Typography, alpha, useTheme } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import CampaignOutlinedIcon from '@mui/icons-material/CampaignOutlined';
import AutoGraphIcon from '@mui/icons-material/AutoGraph';

// ─── Mock Stat Card ───────────────────────────────────────────────────────────

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  change: string;
  positive: boolean;
  delay: string;
}

function StatCard({ icon, label, value, change, positive, delay }: Readonly<StatCardProps>) {
  return (
    <Box
      sx={{
        background: 'rgba(255,255,255,0.07)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.12)',
        borderRadius: '14px',
        p: 1.75,
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        animation: 'fadeSlideUp 0.6s ease forwards',
        animationDelay: delay,
        opacity: 0,
        '@keyframes fadeSlideUp': {
          from: { opacity: 0, transform: 'translateY(12px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
      }}
    >
      <Box
        sx={{
          width: 36,
          height: 36,
          borderRadius: '10px',
          background: 'rgba(255,255,255,0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          color: '#fff',
        }}
      >
        {icon}
      </Box>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography
          sx={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.55)', fontWeight: 500, mb: 0.25 }}
        >
          {label}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.75 }}>
          <Typography sx={{ fontSize: '1rem', fontWeight: 700, color: '#fff', lineHeight: 1 }}>
            {value}
          </Typography>
          <Typography
            sx={{
              fontSize: '0.65rem',
              fontWeight: 600,
              color: positive ? '#4ade80' : '#f87171',
            }}
          >
            {change}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

// ─── Mock Bar Chart ───────────────────────────────────────────────────────────

const BAR_DATA = [
  { id: 'jan', h: 40 },
  { id: 'feb', h: 65 },
  { id: 'mar', h: 48 },
  { id: 'apr', h: 80 },
  { id: 'may', h: 55 },
  { id: 'jun', h: 72 },
  { id: 'jul', h: 90 },
  { id: 'aug', h: 61 },
  { id: 'sep', h: 78 },
  { id: 'oct', h: 85 },
  { id: 'nov', h: 70 },
  { id: 'dec', h: 95 },
];

function MockBarChart() {
  const theme = useTheme();
  return (
    <Box
      sx={{
        background: 'rgba(255,255,255,0.05)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.10)',
        borderRadius: '14px',
        p: 2,
        animation: 'fadeSlideUp 0.6s ease 0.5s forwards',
        opacity: 0,
        '@keyframes fadeSlideUp': {
          from: { opacity: 0, transform: 'translateY(12px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
      }}
    >
      <Box
        sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}
      >
        <Box>
          <Typography sx={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.55)', mb: 0.25 }}>
            Revenue Overview
          </Typography>
          <Typography sx={{ fontSize: '0.95rem', fontWeight: 700, color: '#fff' }}>
            $2.4M
          </Typography>
        </Box>
        <Box
          sx={{
            px: 1,
            py: 0.35,
            borderRadius: '6px',
            background: 'rgba(74,222,128,0.15)',
            border: '1px solid rgba(74,222,128,0.25)',
          }}
        >
          <Typography sx={{ fontSize: '0.65rem', fontWeight: 700, color: '#4ade80' }}>
            +18.4%
          </Typography>
        </Box>
      </Box>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: 0.5,
          height: 52,
        }}
      >
        {BAR_DATA.map(({ id, h }, i) => (
          <Box
            key={id}
            sx={{
              flex: 1,
              borderRadius: '4px 4px 2px 2px',
              background:
                i === BAR_DATA.length - 1
                  ? `linear-gradient(180deg, ${theme.palette.primary.light}, ${theme.palette.primary.main})`
                  : 'rgba(255,255,255,0.18)',
              height: `${h}%`,
              transition: 'height 0.4s ease',
              animation: `growBar 0.6s ease ${0.05 * i + 0.5}s backwards`,
              '@keyframes growBar': {
                from: { height: 0 },
                to: { height: `${h}%` },
              },
            }}
          />
        ))}
      </Box>
    </Box>
  );
}

// ─── Floating Blob ────────────────────────────────────────────────────────────

interface BlobProps {
  size: number;
  top?: string | number;
  left?: string | number;
  right?: string | number;
  bottom?: string | number;
  color: string;
  animationDelay?: string;
  duration?: string;
}

function FloatingBlob({
  size,
  top,
  left,
  right,
  bottom,
  color,
  animationDelay = '0s',
  duration = '8s',
}: Readonly<BlobProps>) {
  return (
    <Box
      sx={{
        position: 'absolute',
        width: size,
        height: size,
        top,
        left,
        right,
        bottom,
        borderRadius: '50%',
        background: color,
        filter: `blur(${size * 0.45}px)`,
        opacity: 0.35,
        animation: `floatBlob ${duration} ease-in-out infinite`,
        animationDelay,
        '@keyframes floatBlob': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(20px, -25px) scale(1.06)' },
          '66%': { transform: 'translate(-15px, 15px) scale(0.96)' },
        },
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}

// ─── LoginHero ────────────────────────────────────────────────────────────────

const STAT_CARDS: StatCardProps[] = [
  {
    icon: <PeopleAltOutlinedIcon sx={{ fontSize: 18 }} />,
    label: 'Active Players',
    value: '84,291',
    change: '+12.3%',
    positive: true,
    delay: '0.2s',
  },
  {
    icon: <CampaignOutlinedIcon sx={{ fontSize: 18 }} />,
    label: 'Campaigns Live',
    value: '142',
    change: '+8',
    positive: true,
    delay: '0.35s',
  },
  {
    icon: <TrendingUpIcon sx={{ fontSize: 18 }} />,
    label: 'Conversion Rate',
    value: '34.7%',
    change: '+2.1%',
    positive: true,
    delay: '0.5s',
  },
  {
    icon: <AutoGraphIcon sx={{ fontSize: 18 }} />,
    label: 'Avg. Session',
    value: '6m 24s',
    change: '-0.3%',
    positive: false,
    delay: '0.65s',
  },
];

export default function LoginHero() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight: '100vh',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #0A0D1E 0%, #12073A 40%, #0C1235 70%, #060A20 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        p: { md: 4, lg: 6 },
      }}
    >
      {/* Ambient blobs */}
      <FloatingBlob
        size={420}
        top="-10%"
        left="-8%"
        color={alpha(theme.palette.primary.main, 0.7)}
        duration="10s"
      />
      <FloatingBlob
        size={320}
        bottom="-5%"
        right="-5%"
        color={alpha(theme.palette.secondary.main, 0.65)}
        animationDelay="3s"
        duration="9s"
      />
      <FloatingBlob
        size={200}
        top="40%"
        right="10%"
        color="#7c3aed"
        animationDelay="1.5s"
        duration="12s"
      />
      <FloatingBlob
        size={150}
        bottom="20%"
        left="5%"
        color="#0ea5e9"
        animationDelay="4s"
        duration="8s"
      />

      {/* Subtle grid overlay */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      {/* Content */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: 480,
          display: 'flex',
          flexDirection: 'column',
          gap: 2.5,
        }}
      >
        {/* Headline card (glassmorphism) */}
        <Box
          sx={{
            background: 'rgba(255,255,255,0.06)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: '20px',
            p: 3.5,
            animation: 'fadeSlideUp 0.7s ease 0.1s forwards',
            opacity: 0,
            '@keyframes fadeSlideUp': {
              from: { opacity: 0, transform: 'translateY(16px)' },
              to: { opacity: 1, transform: 'translateY(0)' },
            },
          }}
        >
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.75,
              px: 1.25,
              py: 0.5,
              borderRadius: '20px',
              background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.25)}, ${alpha(theme.palette.secondary.main, 0.2)})`,
              border: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
              mb: 2,
            }}
          >
            <Box
              sx={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: theme.palette.secondary.main,
                animation: 'pulse 2s ease-in-out infinite',
                '@keyframes pulse': {
                  '0%, 100%': { opacity: 1, transform: 'scale(1)' },
                  '50%': { opacity: 0.5, transform: 'scale(0.8)' },
                },
              }}
            />
            <Typography
              sx={{
                fontSize: '0.7rem',
                fontWeight: 600,
                letterSpacing: '0.06em',
                color: theme.palette.secondary.light,
                textTransform: 'uppercase',
              }}
            >
              CRM Intelligence Platform
            </Typography>
          </Box>

          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              color: '#fff',
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              mb: 1.5,
            }}
          >
            Manage your business{' '}
            <Box
              component="span"
              sx={{
                background: `linear-gradient(90deg, ${theme.palette.primary.light}, ${theme.palette.secondary.light})`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              smarter
            </Box>
          </Typography>

          <Typography
            variant="body2"
            sx={{ color: 'rgba(255,255,255,0.52)', lineHeight: 1.7, fontSize: '0.875rem' }}
          >
            Unify your player data, automate campaigns, and unlock actionable insights — all in one
            elegant dashboard built for modern CRM teams.
          </Typography>
        </Box>

        {/* Stat cards grid */}
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5 }}>
          {STAT_CARDS.map((card) => (
            <StatCard key={card.label} {...card} />
          ))}
        </Box>

        {/* Bar chart */}
        <MockBarChart />
      </Box>
    </Box>
  );
}
