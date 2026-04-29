'use client';

import { CommonInput, CommonSelect } from '@/components/ui/form-elements';
import { Box, FormControlLabel, Switch, Tab, Tabs, Typography } from '@mui/material';
import React from 'react';
import { CAMPAIGN_CATEGORIES, EMAIL_EVENT_TYPES, SUPPORTED_LOCALES } from '../../constant';
import type { StepProps } from '../../types';

const BasicInfoStep: React.FC<StepProps> = ({ formData, onChange, errors }) => {
  const isEmail = formData.type === 'email';
  const showLocalizedSubject = formData.type === 'email';
  const showLocalizedTitle = formData.type === 'popup' || formData.type === 'push';
  const isSms = formData.type === 'sms';

  const handleLocaleChange = (_: React.SyntheticEvent, newLocale: string) => {
    onChange('activeLocale', newLocale);
  };

  const locale = formData.activeLocale;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {/* Name + Category */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
        <CommonInput
          name="name"
          label="Template Name"
          placeholder="e.g. Welcome Email — New Depositors"
          value={formData.name}
          onChange={(e) => onChange('name', e.target.value)}
          required
          error={!!errors.name}
          helperText={errors.name}
        />
        <CommonSelect
          name="category"
          label="Campaign Category"
          options={CAMPAIGN_CATEGORIES}
          value={formData.category || null}
          onChange={(v) => onChange('category', (v ?? '') as string)}
          required
          error={!!errors.category}
          helperText={errors.category}
        />
      </Box>

      {/* Email-only fields */}
      {isEmail && (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
          <CommonSelect
            name="eventType"
            label="Event Type"
            options={EMAIL_EVENT_TYPES}
            value={formData.eventType || null}
            onChange={(v) => onChange('eventType', (v ?? '') as string)}
            required
            error={!!errors.eventType}
            helperText={errors.eventType}
          />
          <CommonInput
            name="fromEmail"
            label="From Email"
            placeholder="noreply@example.com"
            value={formData.fromEmail}
            onChange={(e) => onChange('fromEmail', e.target.value)}
            required
            type="email"
            error={!!errors.fromEmail}
            helperText={errors.fromEmail}
          />
          <CommonInput
            name="fromName"
            label="From Name"
            placeholder="CRM Platform"
            value={formData.fromName}
            onChange={(e) => onChange('fromName', e.target.value)}
            required
            error={!!errors.fromName}
            helperText={errors.fromName}
          />
        </Box>
      )}

      {isSms ? (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Typography variant="body2" color="text.secondary">
            Configure encoding and length limits for your SMS template.
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
            <CommonInput
              name="maxLength"
              label="Max Length (chars)"
              type="number"
              size="small"
              value={formData.maxLength}
              onChange={(e) => onChange('maxLength', Number(e.target.value))}
              slotProps={{ htmlInput: { min: 1, max: 1600 } }}
            />
          </Box>
          <FormControlLabel
            control={
              <Switch
                checked={formData.unicode}
                onChange={(e) => onChange('unicode', e.target.checked)}
                color="primary"
              />
            }
            label={
              <Box>
                <Typography variant="body2">Unicode Encoding</Typography>
                <Typography variant="caption" color="text.secondary">
                  Enables special characters. Reduces max length from 160 to 70 per segment.
                </Typography>
              </Box>
            }
          />
        </Box>
      ) : null}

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
            <CommonInput
              name={`subject.${locale}`}
              label={`Subject (${locale.toUpperCase()})`}
              placeholder="e.g. Hey {{player.firstName}}, your bonus is waiting!"
              value={formData.subject[locale] ?? ''}
              onChange={(e) =>
                onChange('subject', { ...formData.subject, [locale]: e.target.value })
              }
              required={locale === 'en'}
              error={!!errors[`subject.${locale}`]}
              helperText={errors[`subject.${locale}`]}
            />
          )}

          {showLocalizedTitle && formData.type === 'popup' && (
            <CommonInput
              name={`popupTitle.${locale}`}
              label={`Title (${locale.toUpperCase()})`}
              placeholder="Popup title…"
              value={formData.popupTitle[locale] ?? ''}
              onChange={(e) =>
                onChange('popupTitle', { ...formData.popupTitle, [locale]: e.target.value })
              }
              required={locale === 'en'}
              error={!!errors[`popupTitle.${locale}`]}
              helperText={errors[`popupTitle.${locale}`]}
            />
          )}

          {showLocalizedTitle && formData.type === 'push' && (
            <CommonInput
              name={`pushTitle.${locale}`}
              label={`Title (${locale.toUpperCase()})`}
              placeholder="Push notification title…"
              value={formData.pushTitle[locale] ?? ''}
              onChange={(e) =>
                onChange('pushTitle', { ...formData.pushTitle, [locale]: e.target.value })
              }
              required={locale === 'en'}
              error={!!errors[`pushTitle.${locale}`]}
              helperText={errors[`pushTitle.${locale}`]}
            />
          )}
        </Box>
      )}
    </Box>
  );
};

export default BasicInfoStep;
