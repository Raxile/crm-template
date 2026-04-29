'use client';

import { Box, Chip, Typography, alpha, useTheme } from '@mui/material';
import React from 'react';
import type { TemplateFormData } from '../../types';

interface PreviewStepProps {
  formData: TemplateFormData;
}

const PREVIEW_TOKENS: Record<string, string> = {
  '{{player.firstName}}': 'James',
  '{{player.lastName}}': 'Chen',
  '{{bonus.name}}': '50% Reload Bonus',
  '{{bonus.code}}': 'RELOAD50',
};

function resolveTokens(text: string): string {
  return Object.entries(PREVIEW_TOKENS).reduce(
    (s, [token, value]) => s.replaceAll(token, value),
    text,
  );
}

const EmailPreview: React.FC<{ formData: TemplateFormData }> = ({ formData }) => {
  const theme = useTheme();
  const locale = formData.activeLocale;
  const subject = formData.subject[locale] ?? formData.subject['en'] ?? '(no subject)';
  const html = formData.htmlContent[locale] ?? formData.htmlContent['en'] ?? '';
  const resolved = resolveTokens(html);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
      <Box
        sx={{
          px: 1.5,
          py: 0.75,
          borderRadius: 1,
          backgroundColor: alpha(theme.palette.primary.main, 0.06),
          border: `1px dashed ${theme.palette.primary.light}`,
        }}
      >
        <Typography variant="caption" color="text.secondary">
          Subject
        </Typography>
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {resolveTokens(subject) || '—'}
        </Typography>
      </Box>
      {formData.fromEmail && (
        <Typography variant="caption" color="text.secondary">
          From: {formData.fromName || 'Sender'} &lt;{formData.fromEmail}&gt;
        </Typography>
      )}
      <Box
        component="iframe"
        srcDoc={
          resolved ||
          '<p style="color:#aaa;font-family:sans-serif;padding:12px">HTML preview will appear here…</p>'
        }
        sandbox=""
        sx={{
          width: '100%',
          height: 300,
          border: `1px solid ${theme.palette.divider}`,
          borderRadius: 1,
          backgroundColor: '#fff',
        }}
      />
    </Box>
  );
};

const SmsPreview: React.FC<{ formData: TemplateFormData }> = ({ formData }) => {
  const theme = useTheme();
  const locale = formData.activeLocale;
  const text = formData.message[locale] ?? formData.message['en'] ?? '';

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
      <Box
        sx={{
          width: 240,
          border: `3px solid ${theme.palette.grey[800]}`,
          borderRadius: 1,
          overflow: 'hidden',
          backgroundColor: theme.palette.grey[100],
        }}
      >
        {/* Status bar */}
        <Box
          sx={{
            height: 20,
            backgroundColor: theme.palette.grey[800],
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            px: 1,
            gap: 0.5,
          }}
        >
          <Box
            sx={{ width: 10, height: 6, borderRadius: 1, backgroundColor: 'white', opacity: 0.7 }}
          />
          <Box
            sx={{ width: 14, height: 6, borderRadius: 1, backgroundColor: 'white', opacity: 0.85 }}
          />
        </Box>
        {/* Screen */}
        <Box sx={{ p: 1.5, minHeight: 160 }}>
          <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
            Messages
          </Typography>
          <Box
            sx={{
              display: 'inline-block',
              px: 1.5,
              py: 1,
              borderRadius: 2,
              borderBottomRightRadius: 0.5,
              backgroundColor: theme.palette.grey[300],
              maxWidth: '85%',
            }}
          >
            <Typography variant="caption" sx={{ lineHeight: 1.4 }}>
              {resolveTokens(text) || <em style={{ color: '#aaa' }}>SMS preview…</em>}
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

const PopupPreview: React.FC<{ formData: TemplateFormData }> = ({ formData }) => {
  const meta = formData.metadata;
  const locale = formData.activeLocale;
  const title = formData.popupTitle[locale] ?? formData.popupTitle['en'] ?? '';
  const content = formData.popupContent[locale] ?? formData.popupContent['en'] ?? '';

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 200,
        backgroundColor: `rgba(0,0,0,${meta.overlayOpacity})`,
        borderRadius: 1,
        p: 2,
      }}
    >
      <Box
        sx={{
          width: Math.min(meta.width, 280),
          backgroundColor: meta.backgroundColor,
          color: meta.textColor,
          border: `${meta.borderWidth}px solid ${meta.borderColor}`,
          borderRadius: `${meta.borderRadius}px`,
          padding: `${Math.min(meta.padding, 20)}px`,
          boxShadow:
            meta.shadow > 0
              ? `0 ${meta.shadow * 2}px ${meta.shadow * 4}px rgba(0,0,0,0.2)`
              : 'none',
          fontFamily: meta.fontFamily,
          position: 'relative',
        }}
      >
        {meta.showCloseButton && (
          <Box
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              width: 20,
              height: 20,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              opacity: 0.6,
              fontSize: 14,
            }}
          >
            ✕
          </Box>
        )}
        <Typography
          sx={{
            fontWeight: meta.fontWeightTitle,
            fontSize: Math.min(meta.fontSizeTitle, 18),
            mb: 1,
            lineHeight: meta.lineHeight,
          }}
        >
          {resolveTokens(title) || 'Popup Title'}
        </Typography>
        <Typography
          sx={{
            fontWeight: meta.fontWeightContent,
            fontSize: Math.min(meta.fontSizeContent, 13),
            lineHeight: meta.lineHeight,
            opacity: 0.85,
          }}
        >
          {resolveTokens(content) || 'Popup content appears here…'}
        </Typography>
      </Box>
    </Box>
  );
};

const PushPreview: React.FC<{ formData: TemplateFormData }> = ({ formData }) => {
  const theme = useTheme();
  const locale = formData.activeLocale;
  const title = formData.pushTitle[locale] ?? formData.pushTitle['en'] ?? '';
  const body = formData.pushBody[locale] ?? formData.pushBody['en'] ?? '';
  const meta = formData.pushMetadata;

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
      <Box
        sx={{
          width: 280,
          backgroundColor: theme.palette.grey[50],
          border: `1px solid ${theme.palette.divider}`,
          borderRadius: 2,
          p: 1.5,
          display: 'flex',
          gap: 1.5,
          boxShadow: `0 4px 12px rgba(0,0,0,0.12)`,
        }}
      >
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: 1,
            backgroundColor: meta.color,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            fontSize: 18,
          }}
        >
          {formData.pushIcon || '🔔'}
        </Box>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="body2" sx={{ fontWeight: 600, lineHeight: 1.3, mb: 0.25 }} noWrap>
            {resolveTokens(title) || 'Push Notification Title'}
          </Typography>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              lineHeight: 1.3,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {resolveTokens(body) || 'Notification body appears here…'}
          </Typography>
          <Box sx={{ display: 'flex', gap: 0.5, mt: 0.5 }}>
            {meta.sound && (
              <Chip label="sound" size="small" sx={{ height: 16, fontSize: '0.65rem' }} />
            )}
            {meta.vibrate && (
              <Chip label="vibrate" size="small" sx={{ height: 16, fontSize: '0.65rem' }} />
            )}
            <Chip
              label={meta.priority}
              size="small"
              color={
                meta.priority === 'high' ? 'error' : meta.priority === 'low' ? 'default' : 'primary'
              }
              sx={{ height: 16, fontSize: '0.65rem' }}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

const PreviewStep: React.FC<PreviewStepProps> = ({ formData }) => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        border: `1px solid ${theme.palette.divider}`,
        borderRadius: 2,
        overflow: 'hidden',
        backgroundColor: alpha(theme.palette.background.default, 0.6),
      }}
    >
      <Box
        sx={{
          px: 2,
          py: 1.25,
          borderBottom: `1px solid ${theme.palette.divider}`,
          backgroundColor: alpha(theme.palette.primary.main, 0.04),
          display: 'flex',
          alignItems: 'center',
          gap: 1,
        }}
      >
        <i className="ri-eye-line" style={{ color: theme.palette.primary.main }} />
        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
          Live Preview
        </Typography>
        <Chip
          label={formData.activeLocale.toUpperCase()}
          size="small"
          sx={{ ml: 'auto', height: 20, fontSize: '0.7rem' }}
        />
      </Box>
      <Box sx={{ p: 2 }}>
        {formData.type === 'email' && <EmailPreview formData={formData} />}
        {formData.type === 'sms' && <SmsPreview formData={formData} />}
        {formData.type === 'popup' && <PopupPreview formData={formData} />}
        {formData.type === 'push' && <PushPreview formData={formData} />}
      </Box>
    </Box>
  );
};

export default PreviewStep;
