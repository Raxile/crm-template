"use client";

import { memo, useRef, useCallback, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import FormHelperText from "@mui/material/FormHelperText";
import LinearProgress from "@mui/material/LinearProgress";
import Chip from "@mui/material/Chip";
import { useTheme, alpha } from "@mui/material/styles";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import CloseIcon from "@mui/icons-material/Close";
import type { FileItem, CommonFileUploadProps } from "./types";

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function buildFileItem(file: File, maxSizeBytes?: number): FileItem {
  const id = `${file.name}-${file.size}-${Date.now()}`;
  let error: string | undefined;

  if (maxSizeBytes && file.size > maxSizeBytes) {
    error = `Exceeds max size of ${formatBytes(maxSizeBytes)}`;
  }

  const item: FileItem = { id, file };
  if (file.type.startsWith("image/")) item.preview = URL.createObjectURL(file);
  if (error) item.error = error;
  return item;
}

function CommonFileUpload({
  name,
  label,
  value = [],
  onChange,
  onBlur,
  multiple = false,
  accept,
  maxSizeBytes,
  maxFiles,
  disabled = false,
  required = false,
  error = false,
  helperText,
  fullWidth = true,
  sx,
}: Readonly<CommonFileUploadProps>) {
  const theme = useTheme();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const addFiles = useCallback(
    (incoming: File[]) => {
      const remaining = maxFiles ? maxFiles - value.length : Infinity;
      const toProcess = incoming.slice(0, remaining);
      const newItems = toProcess.map((f) => buildFileItem(f, maxSizeBytes));
      onChange?.(multiple ? [...value, ...newItems] : newItems.slice(0, 1));
    },
    [value, onChange, multiple, maxFiles, maxSizeBytes]
  );

  const handleRemove = useCallback(
    (id: string) => {
      const next = value.filter((f) => f.id !== id);
      next
        .filter((f) => !f.preview)
        .forEach((f) => {
          if (f.preview) URL.revokeObjectURL(f.preview);
        });
      onChange?.(next);
    },
    [value, onChange]
  );

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files) addFiles(Array.from(e.target.files));
      e.target.value = "";
    },
    [addFiles]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);
      if (disabled) return;
      addFiles(Array.from(e.dataTransfer.files));
    },
    [disabled, addFiles]
  );

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => setIsDragging(false), []);

  const isAtMax = maxFiles ? value.length >= maxFiles : false;

  const borderColor = error
    ? theme.palette.error.main
    : isDragging
      ? theme.palette.primary.main
      : theme.palette.border?.default ?? theme.palette.divider;

  return (
    <Box sx={{ width: fullWidth ? "100%" : "auto", ...sx }}>
      {label && (
        <Typography
          variant="body2"
          sx={{
            mb: 0.75,
            color: error
              ? theme.palette.error.main
              : theme.palette.text.secondary,
          }}
        >
          {label}
          {required && (
            <Box component="span" sx={{ color: theme.palette.error.main, ml: 0.5 }}>
              *
            </Box>
          )}
        </Typography>
      )}

      {/* ── Drop zone ──────────────────────────────────────────────────────── */}
      {!isAtMax && (
        <Box
          role="button"
          tabIndex={disabled ? -1 : 0}
          aria-label={`Upload ${multiple ? "files" : "file"}`}
          onClick={() => !disabled && inputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onBlur={onBlur}
          sx={{
            border: `1.5px dashed ${borderColor}`,
            borderRadius: `${Number(theme.shape.borderRadius)}px`,
            p: 3,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 1,
            cursor: disabled ? "not-allowed" : "pointer",
            backgroundColor: isDragging
              ? alpha(theme.palette.primary.main, 0.06)
              : "transparent",
            transition: "all 0.2s ease",
            "&:hover": disabled
              ? {}
              : { borderColor: theme.palette.primary.main },
            "&:focus-visible": {
              outline: `2px solid ${theme.palette.primary.main}`,
              outlineOffset: 2,
            },
          }}
        >
          <CloudUploadIcon
            sx={{ fontSize: 36, color: theme.palette.primary.main, opacity: 0.7 }}
          />
          <Typography
            variant="body2"
            sx={{ color: theme.palette.text.secondary, textAlign: "center" }}
          >
            Drag & drop {multiple ? "files" : "a file"} here, or{" "}
            <Box
              component="span"
              sx={{ color: theme.palette.primary.main, fontWeight: 600 }}
            >
              browse
            </Box>
          </Typography>
          {(accept || maxSizeBytes) && (
            <Typography variant="caption" sx={{ color: theme.palette.text.disabled }}>
              {[
                accept && `Accepted: ${accept}`,
                maxSizeBytes && `Max size: ${formatBytes(maxSizeBytes)}`,
              ]
                .filter(Boolean)
                .join(" · ")}
            </Typography>
          )}
        </Box>
      )}

      <input
        ref={inputRef}
        type="file"
        name={name}
        multiple={multiple}
        accept={accept}
        disabled={disabled}
        onChange={handleInputChange}
        style={{ display: "none" }}
        aria-hidden
      />

      {/* ── File list ──────────────────────────────────────────────────────── */}
      {value.length > 0 && (
        <Box sx={{ mt: 1.5, display: "flex", flexDirection: "column", gap: 1 }}>
          {value.map((item) => (
            <Box
              key={item.id}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                p: 1,
                borderRadius: `${Number(theme.shape.borderRadius) * 0.8}px`,
                border: `1px solid ${
                  item.error
                    ? theme.palette.error.main
                    : theme.palette.border?.default ?? theme.palette.divider
                }`,
                backgroundColor: item.error
                  ? alpha(theme.palette.error.main, 0.05)
                  : alpha(theme.palette.primary.main, 0.03),
              }}
            >
              {item.preview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.preview}
                  alt={item.file.name}
                  style={{
                    width: 40,
                    height: 40,
                    objectFit: "cover",
                    borderRadius: 4,
                    flexShrink: 0,
                  }}
                />
              ) : (
                <InsertDriveFileIcon
                  sx={{ fontSize: 28, color: theme.palette.primary.main, flexShrink: 0 }}
                />
              )}

              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography
                  variant="body2"
                  noWrap
                  sx={{
                    fontWeight: 500,
                    color: item.error
                      ? theme.palette.error.main
                      : theme.palette.text.primary,
                  }}
                >
                  {item.file.name}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: theme.palette.text.disabled }}
                >
                  {formatBytes(item.file.size)}
                </Typography>
                {item.error && (
                  <Typography
                    variant="caption"
                    sx={{ display: "block", color: theme.palette.error.main }}
                  >
                    {item.error}
                  </Typography>
                )}
                {!item.error && (
                  <LinearProgress
                    variant="determinate"
                    value={100}
                    color="primary"
                    sx={{ mt: 0.5, height: 2, borderRadius: 1 }}
                  />
                )}
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                {!item.error && (
                  <Chip
                    label="Ready"
                    size="small"
                    color="success"
                    sx={{ fontSize: "0.65rem", height: 18 }}
                  />
                )}
                <IconButton
                  size="small"
                  onClick={() => handleRemove(item.id)}
                  disabled={disabled}
                  aria-label={`Remove ${item.file.name}`}
                >
                  <CloseIcon sx={{ fontSize: 14 }} />
                </IconButton>
              </Box>
            </Box>
          ))}
        </Box>
      )}

      {helperText && (
        <FormHelperText error={error} sx={{ mx: 0, mt: 0.5 }}>
          {helperText}
        </FormHelperText>
      )}
    </Box>
  );
}

export default memo(CommonFileUpload);
