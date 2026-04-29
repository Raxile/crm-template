'use client';

import {
  Box,
  FormControlLabel,
  MenuItem,
  Switch,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material';
import React from 'react';
import { CAMPAIGN_CATEGORIES, EMAIL_EVENT_TYPES, SUPPORTED_LOCALES } from '../../constant';
import type { StepProps } from '../../types';

const BasicInfoStep: React.FC<StepProps> = ({ formData, onChange }) => {
  const isEmail = formData.type === 'email';
  const showLocalizedSubject = formData.type === 'email';
  const showLocalizedTitle = formData.type === 'popup' || formData.type === 'push';

  const handleLocaleChange = (_: React.SyntheticEvent, newLocale: string) => {
    onChange('activeLocale', newLocale);
  };

  const locale = formData.activeLocale;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {/* Name + Category */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
        <TextField
          fullWidth
          required
          label="Template Name"
          placeholder="e.g. Welcome Email — New Depositors"
          value={formData.name}
          onChange={(e) => onChange('name', e.target.value)}
          size="small"
        />
        <TextField
          select
          fullWidth
          required
          label="Campaign Category"
          value={formData.category}
          onChange={(e) => onChange('category', e.target.value)}
          size="small"
        >
          {CAMPAIGN_CATEGORIES.map((c) => (
            <MenuItem key={c.value} value={c.value}>
              {c.label}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      {/* Email-only fields */}
      {isEmail && (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
          <TextField
            select
            fullWidth
            required
            label="Event Type"
            value={formData.eventType}
            onChange={(e) => onChange('eventType', e.target.value)}
            size="small"
          >
            {EMAIL_EVENT_TYPES.map((et) => (
              <MenuItem key={et.value} value={et.value}>
                {et.label}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            fullWidth
            required
            label="From Email"
            placeholder="noreply@example.com"
            value={formData.fromEmail}
            onChange={(e) => onChange('fromEmail', e.target.value)}
            size="small"
            type="email"
          />
          <TextField
            fullWidth
            required
            label="From Name"
            placeholder="CRM Platform"
            value={formData.fromName}
            onChange={(e) => onChange('fromName', e.target.value)}
            size="small"
          />
        </Box>
      )}

      {/* Toggles */}
      <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
        <FormControlLabel
          control={
            <Switch
              checked={formData.isActive}
              onChange={(e) => onChange('isActive', e.target.checked)}
              color="success"
            />
          }
          label="Active"
        />
        <FormControlLabel
          control={
            <Switch
              checked={formData.isPrimary}
              onChange={(e) => onChange('isPrimary', e.target.checked)}
              color="primary"
            />
          }
          label="Primary"
        />
      </Box>

      {/* Language tabs + localized subject/title */}
      {(showLocalizedSubject || showLocalizedTitle) && (
        <Box>
          <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
            {showLocalizedSubject ? 'Subject Line' : 'Title'} per Language
          </Typography>
          <Tabs
            value={locale}
            onChange={handleLocaleChange}
            variant="scrollable"
            scrollButtons="auto"
            sx={{ mb: 2, borderBottom: 1, borderColor: 'divider' }}
          >
            {SUPPORTED_LOCALES.map((l) => (
              <Tab key={l.code} label={l.label} value={l.code} sx={{ minWidth: 56 }} />
            ))}
          </Tabs>

          {showLocalizedSubject && (
            <TextField
              fullWidth
              label={`Subject (${locale.toUpperCase()})`}
              placeholder="e.g. Hey {{player.firstName}}, your bonus is waiting!"
              value={formData.subject[locale] ?? ''}
              onChange={(e) =>
                onChange('subject', { ...formData.subject, [locale]: e.target.value })
              }
              size="small"
              required={locale === 'en'}
            />
          )}

          {showLocalizedTitle && formData.type === 'popup' && (
            <TextField
              fullWidth
              label={`Title (${locale.toUpperCase()})`}
              placeholder="Popup title…"
              value={formData.popupTitle[locale] ?? ''}
              onChange={(e) =>
                onChange('popupTitle', { ...formData.popupTitle, [locale]: e.target.value })
              }
              size="small"
              required={locale === 'en'}
            />
          )}

          {showLocalizedTitle && formData.type === 'push' && (
            <TextField
              fullWidth
              label={`Title (${locale.toUpperCase()})`}
              placeholder="Push notification title…"
              value={formData.pushTitle[locale] ?? ''}
              onChange={(e) =>
                onChange('pushTitle', { ...formData.pushTitle, [locale]: e.target.value })
              }
              size="small"
              required={locale === 'en'}
            />
          )}
        </Box>
      )}
    </Box>
  );
};

export default BasicInfoStep;
