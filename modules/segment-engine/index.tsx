"use client";

import React from "react";
import AddIcon from "@mui/icons-material/Add";
import PageHeader from "@/components/layout/PageHeader";
import {
  Box,
  Typography,
  Stack,
  Button,
  Chip,
  useTheme,
  alpha,
} from "@mui/material";
import Link from "next/link";

const SegmentEngine = () => {
  return (
    <PageHeader
      title="Segment Engine"
      description="Create and manage user segments for targeted campaigns."
      //   actionLabel="Create Segment"
      extra={
        <Link href="/segment-engine/add">
          <Button variant="contained" startIcon={<AddIcon />} size={"small"}>
            Create Segment
          </Button>
        </Link>
      }
    />
  );
};

export default SegmentEngine;
