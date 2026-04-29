'use client';

import { Box, FormControlLabel, MenuItem, Switch, TextField, Typography } from '@mui/material';
import React from 'react';
import { PUSH_ACTION_TYPES, PUSH_PRIORITIES } from '../../constant';
import type { PushMetadata, StepProps } from '../../types';

const SettingsStep: React.FC<StepProps> = ({ formData, onChange }) => {
  if (formData.type === 'sms') {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <Typography variant="body2" color="text.secondary">
          Configure encoding and length limits for your SMS template.
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
          <TextField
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
    );
  }

  if (formData.type === 'push') {
    const meta = formData.pushMetadata;
    const patch = (partial: Partial<PushMetadata>) => {
      onChange('pushMetadata', { ...meta, ...partial });
    };

    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <Typography variant="body2" color="text.secondary">
          Configure delivery settings for your push notification.
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
          <TextField
            select
            label="Priority"
            size="small"
            value={meta.priority}
            onChange={(e) => patch({ priority: e.target.value as PushMetadata['priority'] })}
          >
            {PUSH_PRIORITIES.map((p) => (
              <MenuItem key={p.value} value={p.value}>
                {p.label}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            select
            label="Action Type"
            size="small"
            value={meta.actionType}
            onChange={(e) => patch({ actionType: e.target.value as PushMetadata['actionType'] })}
          >
            {PUSH_ACTION_TYPES.map((a) => (
              <MenuItem key={a.value} value={a.value}>
                {a.label}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            label="TTL (seconds)"
            type="number"
            size="small"
            value={meta.ttl}
            onChange={(e) => patch({ ttl: Number(e.target.value) })}
            slotProps={{ htmlInput: { min: 0 } }}
          />
          <TextField
            label="Accent Color"
            size="small"
            value={meta.color}
            onChange={(e) => patch({ color: e.target.value })}
            placeholder="#1976d2"
          />
          <TextField
            label="Click Action"
            size="small"
            value={meta.clickAction ?? ''}
            onChange={(e) => patch({ clickAction: e.target.value })}
            placeholder="OPEN_ACTIVITY or deep-link URL"
          />
        </Box>
        <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
          <FormControlLabel
            control={
              <Switch
                checked={meta.sound}
                onChange={(e) => patch({ sound: e.target.checked })}
                color="primary"
              />
            }
            label="Sound"
          />
          <FormControlLabel
            control={
              <Switch
                checked={meta.vibrate}
                onChange={(e) => patch({ vibrate: e.target.checked })}
                color="primary"
              />
            }
            label="Vibrate"
          />
          <FormControlLabel
            control={
              <Switch
                checked={meta.badge}
                onChange={(e) => patch({ badge: e.target.checked })}
                color="primary"
              />
            }
            label="Badge"
          />
          {meta.badge && (
            <TextField
              label="Badge Count"
              type="number"
              size="small"
              value={meta.badgeCount}
              onChange={(e) => patch({ badgeCount: Number(e.target.value) })}
              sx={{ width: 140 }}
            />
          )}
        </Box>
      </Box>
    );
  }

  return null;
};

export default SettingsStep;
