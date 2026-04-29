'use client';

import { Box, Tab, Tabs, TextField, Typography } from '@mui/material';
import React from 'react';
import { SUPPORTED_LOCALES } from '../../constant';
import type { StepProps } from '../../types';

const DEFAULT_HTML = `<!DOCTYPE html>
<html>
  <head><meta charset="UTF-8" /></head>
  <body style="font-family: sans-serif; padding: 24px;">
    <h1>Hello, {{player.firstName}}!</h1>
    <p>Your <strong>{{bonus.name}}</strong> is ready to claim.</p>
  </body>
</html>`;

const ContentStep: React.FC<StepProps> = ({ formData, onChange }) => {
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
        <TextField
          fullWidth
          label={`HTML Content (${locale.toUpperCase()})`}
          multiline
          minRows={10}
          value={formData.htmlContent[locale] ?? (locale === 'en' ? DEFAULT_HTML : '')}
          onChange={(e) =>
            onChange('htmlContent', { ...formData.htmlContent, [locale]: e.target.value })
          }
          slotProps={{ input: { sx: { fontFamily: 'monospace', fontSize: '0.8rem' } } }}
          size="small"
          required={locale === 'en'}
        />
        <TextField
          fullWidth
          label="Plain Text Fallback (all languages)"
          multiline
          minRows={4}
          value={formData.textContent}
          onChange={(e) => onChange('textContent', e.target.value)}
          size="small"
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
          <TextField
            fullWidth
            label={`Message (${locale.toUpperCase()})`}
            multiline
            minRows={4}
            value={text}
            onChange={(e) => onChange('message', { ...formData.message, [locale]: e.target.value })}
            size="small"
            required={locale === 'en'}
            placeholder="SMS message text… Use {{player.firstName}} for personalisation."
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
        <TextField
          fullWidth
          label={`Content (${locale.toUpperCase()})`}
          multiline
          minRows={5}
          value={formData.popupContent[locale] ?? ''}
          onChange={(e) =>
            onChange('popupContent', { ...formData.popupContent, [locale]: e.target.value })
          }
          size="small"
          required={locale === 'en'}
          placeholder="Popup body text… Supports {{variable}} tokens."
        />
        <TextField
          fullWidth
          label="Action URL"
          placeholder="https://example.com/claim"
          value={formData.actionUrl}
          onChange={(e) => onChange('actionUrl', e.target.value)}
          size="small"
        />
      </Box>
    );
  }

  if (formData.type === 'push') {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {localeTabs}
        <TextField
          fullWidth
          label={`Body (${locale.toUpperCase()})`}
          multiline
          minRows={4}
          value={formData.pushBody[locale] ?? ''}
          onChange={(e) => onChange('pushBody', { ...formData.pushBody, [locale]: e.target.value })}
          size="small"
          required={locale === 'en'}
          placeholder="Push notification body text…"
        />
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
          <TextField
            fullWidth
            label="Icon (emoji or URL)"
            placeholder="🎁 or https://…/icon.png"
            value={formData.pushIcon}
            onChange={(e) => onChange('pushIcon', e.target.value)}
            size="small"
          />
          <TextField
            fullWidth
            label="Action URL"
            placeholder="https://example.com/offer"
            value={formData.actionUrl}
            onChange={(e) => onChange('actionUrl', e.target.value)}
            size="small"
          />
        </Box>
      </Box>
    );
  }

  return null;
};

export default ContentStep;
