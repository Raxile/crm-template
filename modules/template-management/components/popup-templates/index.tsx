'use client';

import AddIcon from '@mui/icons-material/Add';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Tooltip,
  Typography,
  useTheme,
  alpha,
} from '@mui/material';
import Link from 'next/link';
import React, { useMemo, useState } from 'react';
import type { PopupTemplate } from '../../types';

const DUMMY_POPUP_TEMPLATES: PopupTemplate[] = [
  {
    id: 1,
    name: 'Welcome Popup',
    type: 'popup',
    category: 'welcome',
    isActive: true,
    isPrimary: true,
    createdAt: '2025-01-10T09:00:00Z',
    title: { en: 'Welcome, {{player.firstName}}!' },
    content: { en: 'Your account is ready. Explore and start playing!' },
    metadata: {
      backgroundColor: '#1a237e',
      textColor: '#ffffff',
      borderColor: '#3949ab',
      borderWidth: 0,
      borderRadius: 16,
      width: 400,
      height: 300,
      position: 'center',
      animation: 'fadeIn',
      animationDuration: 400,
      animationDelay: 0,
      animationEasing: 'ease-in-out',
      fontFamily: 'Roboto',
      fontWeightTitle: 700,
      fontSizeTitle: 22,
      fontWeightContent: 400,
      fontSizeContent: 15,
      textAlign: 'center',
      textTransform: 'none',
      lineHeight: 1.6,
      letterSpacing: 0,
      shadow: 6,
      opacity: 1,
      padding: 32,
      margin: 0,
      overlayColor: '#000000',
      overlayOpacity: 0.6,
      overlayBlur: 4,
      imageMaxHeight: 160,
      showCloseButton: true,
      autoClose: false,
      autoCloseDelay: 5,
    },
  },
  {
    id: 2,
    name: 'Flash Sale Offer',
    type: 'popup',
    category: 'bonus_code',
    isActive: true,
    isPrimary: false,
    createdAt: '2025-02-14T12:00:00Z',
    title: { en: '🔥 Flash Sale — 24h Only!' },
    content: { en: 'Use code {{bonus.code}} for a {{bonus.name}}. Offer ends midnight.' },
    actionUrl: 'https://platform.com/promotions',
    metadata: {
      backgroundColor: '#ff6f00',
      textColor: '#ffffff',
      borderColor: '#ffab40',
      borderWidth: 2,
      borderRadius: 12,
      width: 420,
      height: 280,
      position: 'center',
      animation: 'zoomIn',
      animationDuration: 350,
      animationDelay: 200,
      animationEasing: 'ease-out',
      fontFamily: 'Roboto',
      fontWeightTitle: 700,
      fontSizeTitle: 20,
      fontWeightContent: 400,
      fontSizeContent: 14,
      textAlign: 'center',
      textTransform: 'none',
      lineHeight: 1.5,
      letterSpacing: 0,
      shadow: 8,
      opacity: 1,
      padding: 28,
      margin: 0,
      overlayColor: '#000000',
      overlayOpacity: 0.65,
      overlayBlur: 0,
      imageMaxHeight: 140,
      showCloseButton: true,
      autoClose: true,
      autoCloseDelay: 10,
    },
  },
  {
    id: 3,
    name: 'VIP Upgrade Announcement',
    type: 'popup',
    category: 'winning_players',
    isActive: false,
    isPrimary: false,
    createdAt: '2025-03-01T10:00:00Z',
    title: { en: "⭐ You've been upgraded to VIP!" },
    content: {
      en: 'Congratulations {{player.firstName}}! Enjoy exclusive rewards and priority support.',
    },
    metadata: {
      backgroundColor: '#4a148c',
      textColor: '#f3e5f5',
      borderColor: '#7b1fa2',
      borderWidth: 1,
      borderRadius: 20,
      width: 380,
      height: 320,
      position: 'center',
      animation: 'bounce',
      animationDuration: 500,
      animationDelay: 100,
      animationEasing: 'ease-in-out',
      fontFamily: 'Roboto',
      fontWeightTitle: 700,
      fontSizeTitle: 21,
      fontWeightContent: 400,
      fontSizeContent: 14,
      textAlign: 'center',
      textTransform: 'none',
      lineHeight: 1.6,
      letterSpacing: 0.5,
      shadow: 10,
      opacity: 1,
      padding: 30,
      margin: 0,
      overlayColor: '#1a0033',
      overlayOpacity: 0.7,
      overlayBlur: 6,
      imageMaxHeight: 180,
      showCloseButton: true,
      autoClose: false,
      autoCloseDelay: 5,
    },
  },
  {
    id: 4,
    name: 'New Game Alert',
    type: 'popup',
    category: 'new_provider',
    isActive: true,
    isPrimary: false,
    createdAt: '2025-04-10T14:30:00Z',
    title: { en: '🎮 New Games Available!' },
    content: { en: 'Check out the latest titles from our newest provider. Play now and win big!' },
    metadata: {
      backgroundColor: '#00695c',
      textColor: '#e0f2f1',
      borderColor: '#004d40',
      borderWidth: 0,
      borderRadius: 14,
      width: 400,
      height: 290,
      position: 'bottom-right',
      animation: 'slideIn',
      animationDuration: 300,
      animationDelay: 0,
      animationEasing: 'ease-out',
      fontFamily: 'Roboto',
      fontWeightTitle: 600,
      fontSizeTitle: 18,
      fontWeightContent: 400,
      fontSizeContent: 14,
      textAlign: 'left',
      textTransform: 'none',
      lineHeight: 1.5,
      letterSpacing: 0,
      shadow: 4,
      opacity: 0.97,
      padding: 24,
      margin: 0,
      overlayColor: '#000000',
      overlayOpacity: 0,
      overlayBlur: 0,
      imageMaxHeight: 150,
      showCloseButton: true,
      autoClose: true,
      autoCloseDelay: 8,
    },
  },
];

const PopupTemplates: React.FC = () => {
  const theme = useTheme();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Inactive'>('All');

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return DUMMY_POPUP_TEMPLATES.filter((t) => {
      const matchesSearch = !q || t.name.toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === 'All' ||
        (statusFilter === 'Active' && t.isActive) ||
        (statusFilter === 'Inactive' && !t.isActive);
      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  return (
    <Box>
      {/* Toolbar */}
      <Box
        sx={{
          px: 2,
          py: 1.5,
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          flexWrap: 'wrap',
          borderBottom: `1px solid ${theme.palette.divider}`,
        }}
      >
        <TextField
          size="small"
          placeholder="Search popup templates…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ width: 260 }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <i className="ri-search-line" style={{ color: theme.palette.text.disabled }} />
                </InputAdornment>
              ),
            },
          }}
        />

        <Divider orientation="vertical" flexItem />

        <Stack direction="row" spacing={0.75}>
          {(['All', 'Active', 'Inactive'] as const).map((s) => (
            <Chip
              key={s}
              label={s}
              size="small"
              onClick={() => setStatusFilter(s)}
              variant={statusFilter === s ? 'filled' : 'outlined'}
              color={s === 'Active' ? 'success' : s === 'Inactive' ? 'error' : 'primary'}
              sx={{ cursor: 'pointer', fontWeight: statusFilter === s ? 600 : 400 }}
            />
          ))}
        </Stack>

        <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="caption" color="text.secondary">
            {filtered.length} result{filtered.length !== 1 ? 's' : ''}
          </Typography>
          <Link href="/template-management/popup/create">
            <Button variant="contained" startIcon={<AddIcon />} size="small">
              New Popup Template
            </Button>
          </Link>
        </Box>
      </Box>

      {/* Card Grid */}
      <Box
        sx={{
          p: 2,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 2,
        }}
      >
        {filtered.length === 0 ? (
          <Box sx={{ gridColumn: '1 / -1', py: 6, textAlign: 'center' }}>
            <Typography color="text.disabled">No popup templates found</Typography>
          </Box>
        ) : (
          filtered.map((tmpl) => (
            <Card
              key={tmpl.id}
              sx={{
                borderRadius: 2,
                border: `1px solid ${theme.palette.divider}`,
                boxShadow: 'none',
                overflow: 'hidden',
                transition: 'box-shadow 0.2s',
                '&:hover': { boxShadow: 3 },
              }}
            >
              {/* Color strip preview */}
              <Box
                sx={{
                  height: 6,
                  background: `linear-gradient(90deg, ${tmpl.metadata.backgroundColor}, ${alpha(tmpl.metadata.textColor === '#ffffff' ? tmpl.metadata.backgroundColor : tmpl.metadata.textColor, 0.3)})`,
                }}
              />
              <CardContent sx={{ pb: '12px !important' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }} noWrap>
                    {tmpl.name}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    <Tooltip title="Edit">
                      <Link href={`/template-management/popup/edit/${tmpl.id}`}>
                        <IconButton size="small">
                          <i className="ri-edit-line" style={{ fontSize: 14 }} />
                        </IconButton>
                      </Link>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton size="small" color="error">
                        <i className="ri-delete-bin-line" style={{ fontSize: 14 }} />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Box>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    mb: 1.5,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    fontSize: '0.78rem',
                  }}
                >
                  {tmpl.title['en'] ?? '—'}
                </Typography>

                <Stack direction="row" spacing={0.75} sx={{ flexWrap: 'wrap' }}>
                  <Chip
                    label={tmpl.category.replace('_', ' ')}
                    size="small"
                    variant="outlined"
                    sx={{ fontSize: '0.7rem', height: 20 }}
                  />
                  <Chip
                    label={tmpl.isActive ? 'Active' : 'Inactive'}
                    size="small"
                    color={tmpl.isActive ? 'success' : 'error'}
                    sx={{ fontSize: '0.7rem', height: 20 }}
                  />
                  {tmpl.isPrimary && (
                    <Chip
                      label="Primary"
                      size="small"
                      color="primary"
                      sx={{ fontSize: '0.7rem', height: 20 }}
                    />
                  )}
                </Stack>

                <Box
                  sx={{
                    mt: 1.5,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                  }}
                >
                  <Box
                    sx={{
                      width: 14,
                      height: 14,
                      borderRadius: '50%',
                      backgroundColor: tmpl.metadata.backgroundColor,
                      border: `2px solid ${theme.palette.divider}`,
                      flexShrink: 0,
                    }}
                  />
                  <Typography variant="caption" color="text.disabled">
                    {tmpl.metadata.width}×{tmpl.metadata.height}px · {tmpl.metadata.position} ·{' '}
                    {tmpl.metadata.animation}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          ))
        )}
      </Box>
    </Box>
  );
};

export default PopupTemplates;
