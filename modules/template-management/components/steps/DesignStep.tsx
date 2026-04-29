'use client';

import {
  Box,
  FormControlLabel,
  InputAdornment,
  MenuItem,
  Slider,
  Switch,
  TextField,
  Typography,
} from '@mui/material';
import React from 'react';
import {
  ANIMATION_EASINGS,
  FONT_FAMILIES,
  POPUP_ANIMATIONS,
  POPUP_POSITIONS,
} from '../../constant';
import type { PopupMetadata, StepProps } from '../../types';

const SectionLabel: React.FC<{ label: string }> = ({ label }) => (
  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1.5, mt: 1 }} color="text.secondary">
    {label}
  </Typography>
);

const DesignStep: React.FC<StepProps> = ({ formData, onChange, errors }) => {
  const meta = formData.metadata;

  const patch = (partial: Partial<PopupMetadata>) => {
    onChange('metadata', { ...meta, ...partial });
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
      {/* Dimensions & Position */}
      <SectionLabel label="Dimensions & Position" />
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2, mb: 2 }}>
        <TextField
          label="Width (px)"
          type="number"
          size="small"
          value={meta.width}
          onChange={(e) => patch({ width: Number(e.target.value) })}
          slotProps={{ htmlInput: { min: 100 } }}
          error={!!errors['metadata.width']}
          helperText={errors['metadata.width']}
        />
        <TextField
          label="Height (px)"
          type="number"
          size="small"
          value={meta.height}
          onChange={(e) => patch({ height: Number(e.target.value) })}
          slotProps={{ htmlInput: { min: 100 } }}
          error={!!errors['metadata.height']}
          helperText={errors['metadata.height']}
        />
        <TextField
          select
          label="Position"
          size="small"
          value={meta.position}
          onChange={(e) => patch({ position: e.target.value as PopupMetadata['position'] })}
        >
          {POPUP_POSITIONS.map((p) => (
            <MenuItem key={p.value} value={p.value}>
              {p.label}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          label="Border Radius (px)"
          type="number"
          size="small"
          value={meta.borderRadius}
          onChange={(e) => patch({ borderRadius: Number(e.target.value) })}
        />
        <TextField
          label="Padding (px)"
          type="number"
          size="small"
          value={meta.padding}
          onChange={(e) => patch({ padding: Number(e.target.value) })}
        />
        <TextField
          label="Margin (px)"
          type="number"
          size="small"
          value={meta.margin}
          onChange={(e) => patch({ margin: Number(e.target.value) })}
        />
      </Box>

      {/* Colors */}
      <SectionLabel label="Colors" />
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2, mb: 2 }}>
        <TextField
          label="Background Color"
          size="small"
          value={meta.backgroundColor}
          onChange={(e) => patch({ backgroundColor: e.target.value })}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <input
                    type="color"
                    value={meta.backgroundColor}
                    onChange={(e) => patch({ backgroundColor: e.target.value })}
                    style={{ width: 24, height: 24, border: 'none', padding: 0, cursor: 'pointer' }}
                  />
                </InputAdornment>
              ),
            },
          }}
        />
        <TextField
          label="Text Color"
          size="small"
          value={meta.textColor}
          onChange={(e) => patch({ textColor: e.target.value })}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <input
                    type="color"
                    value={meta.textColor}
                    onChange={(e) => patch({ textColor: e.target.value })}
                    style={{ width: 24, height: 24, border: 'none', padding: 0, cursor: 'pointer' }}
                  />
                </InputAdornment>
              ),
            },
          }}
        />
        <TextField
          label="Border Color"
          size="small"
          value={meta.borderColor}
          onChange={(e) => patch({ borderColor: e.target.value })}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <input
                    type="color"
                    value={meta.borderColor}
                    onChange={(e) => patch({ borderColor: e.target.value })}
                    style={{ width: 24, height: 24, border: 'none', padding: 0, cursor: 'pointer' }}
                  />
                </InputAdornment>
              ),
            },
          }}
        />
        <TextField
          label="Border Width (px)"
          type="number"
          size="small"
          value={meta.borderWidth}
          onChange={(e) => patch({ borderWidth: Number(e.target.value) })}
        />
        <Box>
          <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: 'block' }}>
            Opacity: {meta.opacity}
          </Typography>
          <Slider
            value={meta.opacity}
            min={0}
            max={1}
            step={0.05}
            onChange={(_, v) => patch({ opacity: v as number })}
            size="small"
          />
        </Box>
        <Box>
          <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: 'block' }}>
            Shadow: {meta.shadow}
          </Typography>
          <Slider
            value={meta.shadow}
            min={0}
            max={24}
            step={1}
            onChange={(_, v) => patch({ shadow: v as number })}
            size="small"
          />
        </Box>
      </Box>

      {/* Typography */}
      <SectionLabel label="Typography" />
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2, mb: 2 }}>
        <TextField
          select
          label="Font Family"
          size="small"
          value={meta.fontFamily}
          onChange={(e) => patch({ fontFamily: e.target.value })}
        >
          {FONT_FAMILIES.map((f) => (
            <MenuItem key={f} value={f}>
              {f}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          label="Title Font Size (px)"
          type="number"
          size="small"
          value={meta.fontSizeTitle}
          onChange={(e) => patch({ fontSizeTitle: Number(e.target.value) })}
        />
        <TextField
          label="Content Font Size (px)"
          type="number"
          size="small"
          value={meta.fontSizeContent}
          onChange={(e) => patch({ fontSizeContent: Number(e.target.value) })}
        />
        <TextField
          label="Title Font Weight"
          type="number"
          size="small"
          value={meta.fontWeightTitle}
          onChange={(e) => patch({ fontWeightTitle: Number(e.target.value) })}
        />
        <TextField
          label="Content Font Weight"
          type="number"
          size="small"
          value={meta.fontWeightContent}
          onChange={(e) => patch({ fontWeightContent: Number(e.target.value) })}
        />
        <TextField
          label="Line Height"
          type="number"
          size="small"
          value={meta.lineHeight}
          onChange={(e) => patch({ lineHeight: Number(e.target.value) })}
          slotProps={{ htmlInput: { step: 0.1 } }}
        />
      </Box>

      {/* Animation */}
      <SectionLabel label="Animation" />
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2, mb: 2 }}>
        <TextField
          select
          label="Animation"
          size="small"
          value={meta.animation}
          onChange={(e) => patch({ animation: e.target.value as PopupMetadata['animation'] })}
        >
          {POPUP_ANIMATIONS.map((a) => (
            <MenuItem key={a.value} value={a.value}>
              {a.label}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          label="Duration (ms)"
          type="number"
          size="small"
          value={meta.animationDuration}
          onChange={(e) => patch({ animationDuration: Number(e.target.value) })}
        />
        <TextField
          label="Delay (ms)"
          type="number"
          size="small"
          value={meta.animationDelay}
          onChange={(e) => patch({ animationDelay: Number(e.target.value) })}
        />
        <TextField
          select
          label="Easing"
          size="small"
          value={meta.animationEasing}
          onChange={(e) => patch({ animationEasing: e.target.value })}
        >
          {ANIMATION_EASINGS.map((e) => (
            <MenuItem key={e} value={e}>
              {e}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      {/* Overlay */}
      <SectionLabel label="Overlay" />
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2, mb: 2 }}>
        <TextField
          label="Overlay Color"
          size="small"
          value={meta.overlayColor}
          onChange={(e) => patch({ overlayColor: e.target.value })}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <input
                    type="color"
                    value={meta.overlayColor}
                    onChange={(e) => patch({ overlayColor: e.target.value })}
                    style={{ width: 24, height: 24, border: 'none', padding: 0, cursor: 'pointer' }}
                  />
                </InputAdornment>
              ),
            },
          }}
        />
        <Box>
          <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: 'block' }}>
            Overlay Opacity: {meta.overlayOpacity}
          </Typography>
          <Slider
            value={meta.overlayOpacity}
            min={0}
            max={1}
            step={0.05}
            onChange={(_, v) => patch({ overlayOpacity: v as number })}
            size="small"
          />
        </Box>
        <TextField
          label="Overlay Blur (px)"
          type="number"
          size="small"
          value={meta.overlayBlur}
          onChange={(e) => patch({ overlayBlur: Number(e.target.value) })}
        />
      </Box>

      {/* Behaviour */}
      <SectionLabel label="Behaviour" />
      <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', mb: 2 }}>
        <FormControlLabel
          control={
            <Switch
              checked={meta.showCloseButton}
              onChange={(e) => patch({ showCloseButton: e.target.checked })}
              color="primary"
            />
          }
          label="Show Close Button"
        />
        <FormControlLabel
          control={
            <Switch
              checked={meta.autoClose}
              onChange={(e) => patch({ autoClose: e.target.checked })}
              color="warning"
            />
          }
          label="Auto Close"
        />
        {meta.autoClose && (
          <TextField
            label="Auto Close Delay (s)"
            type="number"
            size="small"
            value={meta.autoCloseDelay}
            onChange={(e) => patch({ autoCloseDelay: Number(e.target.value) })}
            sx={{ width: 180 }}
          />
        )}
      </Box>
    </Box>
  );
};

export default DesignStep;
