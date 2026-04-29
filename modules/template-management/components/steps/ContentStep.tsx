'use client';

import { CommonInput } from '@/components/ui/form-elements';
import { Box, Tab, Tabs, Typography } from '@mui/material';
import React from 'react';
import { SUPPORTED_LOCALES } from '../../constant';
import type { StepProps } from '../../types';

const ContentStep: React.FC<StepProps> = ({ formData, onChange, errors }) => {
  const locale = formData.activeLocale;

  const handleLocaleChange = (_: React.SyntheticEvent, newLocale: string) => {
    onChange('activeLocale', newLocale);
  };

  const localeTabs = (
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
  );

  if (formData.type === 'email') {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {localeTabs}
        <CommonInput
          name={`htmlContent.${locale}`}
          label={`HTML Content (${locale.toUpperCase()})`}
          multiline
          rows={10}
          value={formData.htmlContent[locale] ?? (locale === 'en' ? '' : '')}
          onChange={(e) =>
            onChange('htmlContent', { ...formData.htmlContent, [locale]: e.target.value })
          }
          required={locale === 'en'}
          error={!!errors[`htmlContent.${locale}`]}
          helperText={errors[`htmlContent.${locale}`]}
          sx={{ '& .MuiInputBase-input': { fontFamily: 'monospace', fontSize: '0.8rem' } }}
        />
        <CommonInput
          name="textContent"
          label="Plain Text Fallback (all languages)"
          multiline
          rows={4}
          value={formData.textContent}
          onChange={(e) => onChange('textContent', e.target.value)}
          placeholder="Plain text version for email clients that don't support HTML…"
        />
      </Box>
    );
  }

  if (formData.type === 'sms') {
    const text = formData.message[locale] ?? '';
    const remaining = formData.maxLength - text.length;
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {localeTabs}
        <Box>
          <CommonInput
            name={`message.${locale}`}
            label={`Message (${locale.toUpperCase()})`}
            multiline
            rows={4}
            value={text}
            onChange={(e) => onChange('message', { ...formData.message, [locale]: e.target.value })}
            required={locale === 'en'}
            placeholder="SMS message text… Use {{player.firstName}} for personalisation."
            error={!!errors[`message.${locale}`]}
            helperText={errors[`message.${locale}`]}
          />
          <Typography
            variant="caption"
            sx={{ mt: 0.5, display: 'block', textAlign: 'right' }}
            color={remaining < 0 ? 'error' : remaining < 20 ? 'warning.main' : 'text.secondary'}
          >
            {text.length} / {formData.maxLength}
          </Typography>
        </Box>
      </Box>
    );
  }

  if (formData.type === 'popup') {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {localeTabs}
        <CommonInput
          name={`popupContent.${locale}`}
          label={`Content (${locale.toUpperCase()})`}
          multiline
          rows={5}
          value={formData.popupContent[locale] ?? ''}
          onChange={(e) =>
            onChange('popupContent', { ...formData.popupContent, [locale]: e.target.value })
          }
          required={locale === 'en'}
          placeholder="Popup body text… Supports {{variable}} tokens."
          error={!!errors[`popupContent.${locale}`]}
          helperText={errors[`popupContent.${locale}`]}
        />
        <CommonInput
          name="actionUrl"
          label="Action URL"
          placeholder="https://example.com/claim"
          value={formData.actionUrl}
          onChange={(e) => onChange('actionUrl', e.target.value)}
        />
      </Box>
    );
  }

  if (formData.type === 'push') {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {localeTabs}
        <CommonInput
          name={`pushBody.${locale}`}
          label={`Body (${locale.toUpperCase()})`}
          multiline
          rows={4}
          value={formData.pushBody[locale] ?? ''}
          onChange={(e) => onChange('pushBody', { ...formData.pushBody, [locale]: e.target.value })}
          required={locale === 'en'}
          placeholder="Push notification body text…"
          error={!!errors[`pushBody.${locale}`]}
          helperText={errors[`pushBody.${locale}`]}
        />
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
          <CommonInput
            name="pushIcon"
            label="Icon (emoji or URL)"
            placeholder="🎁 or https://…/icon.png"
            value={formData.pushIcon}
            onChange={(e) => onChange('pushIcon', e.target.value)}
          />
          <CommonInput
            name="actionUrl"
            label="Action URL"
            placeholder="https://example.com/offer"
            value={formData.actionUrl}
            onChange={(e) => onChange('actionUrl', e.target.value)}
          />
        </Box>
      </Box>
    );
  }

  return null;
};

export default ContentStep;
