"use client";

import React from "react";
import {
  Box,
  Typography,
  Stack,
  Button,
  Chip,
  useTheme,
  alpha,
} from "@mui/material";

interface PageHeaderProps {
  title: string;
  description?: string;
  actionLabel?: string;
  onActionClick?: () => void;
  actionIcon?: React.ReactNode;
  extra?: React.ReactNode;
  tag?: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  description,
  actionLabel,
  onActionClick,
  actionIcon,
  extra,
  tag,
}) => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        mb: 3,
        px: { xs: 2, md: 3 },
        py: 2.5,
      }}
    >
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
        sx={{
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", md: "center" },
        }}
      >
        {/* LEFT */}
        <Box>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
              }}
            >
              {title}
            </Typography>

            {tag && (
              <Chip
                label={tag}
                size="small"
                sx={{
                  height: 22,
                  fontWeight: 600,
                  borderRadius: 1.5,
                }}
              />
            )}
          </Stack>

          {description && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 0.5 }}
            >
              {description}
            </Typography>
          )}
        </Box>

        {/* RIGHT */}
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
          {extra}

          {actionLabel && (
            <Button
              variant="contained"
              onClick={onActionClick}
              startIcon={actionIcon}
              size={"small"}
            >
              {actionLabel}
            </Button>
          )}
        </Stack>
      </Stack>
    </Box>
  );
};

export default PageHeader;