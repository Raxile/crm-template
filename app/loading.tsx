// loading.tsx is wrapped by layout.tsx, so the Sidebar, Header, and Footer
// are already rendered. This file only needs to cover the page content area.

import { Box, Skeleton } from "@mui/material";

function StatCardSkeleton() {
  return (
    <Box
      sx={{
        p: 2.5,
        borderRadius: 2,
        border: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
      }}
    >
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
        <Skeleton variant="text" width={90} height={16} sx={{ borderRadius: 1 }} />
        <Skeleton variant="circular" width={32} height={32} />
      </Box>
      <Skeleton variant="text" width={120} height={34} sx={{ borderRadius: 1, mb: 0.5 }} />
      <Skeleton variant="text" width={80} height={14} sx={{ borderRadius: 1 }} />
    </Box>
  );
}

function ChartSkeleton() {
  return (
    <Box
      sx={{
        p: 2.5,
        borderRadius: 2,
        border: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
      }}
    >
      <Skeleton variant="text" width={140} height={20} sx={{ borderRadius: 1, mb: 0.5 }} />
      <Skeleton variant="text" width={200} height={14} sx={{ borderRadius: 1, mb: 2.5 }} />
      <Skeleton variant="rectangular" height={200} sx={{ borderRadius: 1.5 }} />
    </Box>
  );
}

function TableSkeleton() {
  return (
    <Box
      sx={{
        p: 2.5,
        borderRadius: 2,
        border: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
      }}
    >
      <Skeleton variant="text" width={160} height={20} sx={{ borderRadius: 1, mb: 2.5 }} />
      {/* Table header */}
      <Box
        sx={{
          display: "flex",
          gap: 2,
          mb: 1.5,
          pb: 1.5,
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        {[100, 140, 80, 100].map((w, i) => (
          /* eslint-disable-next-line react/no-array-index-key */
          <Skeleton key={i} variant="text" width={w} height={14} sx={{ borderRadius: 1 }} />
        ))}
      </Box>
      {/* Rows */}
      {[0, 1, 2, 3, 4].map((row) => (
        <Box
          key={row}
          sx={{
            display: "flex",
            gap: 2,
            py: 1.25,
            borderBottom: "1px solid",
            borderColor: "divider",
          }}
        >
          {[100, 140, 80, 100].map((w, col) => (
            /* eslint-disable-next-line react/no-array-index-key */
            <Skeleton key={col} variant="text" width={w} height={14} sx={{ borderRadius: 1 }} />
          ))}
        </Box>
      ))}
    </Box>
  );
}

export default function Loading() {
  return (
    <Box
      sx={{
        flex: 1,
        p: { xs: 2, md: 3 },
        display: "flex",
        flexDirection: "column",
        gap: 3,
      }}
    >
      {/* Page title area */}
      <Box>
        <Skeleton variant="text" width={200} height={32} sx={{ borderRadius: 1, mb: 0.5 }} />
        <Skeleton variant="text" width={320} height={18} sx={{ borderRadius: 1 }} />
      </Box>

      {/* Stat cards row */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" },
          gap: 2,
        }}
      >
        {[0, 1, 2, 3].map((i) => (
          <StatCardSkeleton key={i} />
        ))}
      </Box>

      {/* Charts row */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" },
          gap: 2,
        }}
      >
        <ChartSkeleton />
        <ChartSkeleton />
      </Box>

      {/* Table */}
      <TableSkeleton />
    </Box>
  );
}
