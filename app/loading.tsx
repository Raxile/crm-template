import { Box, Skeleton } from "@mui/material";

// Route-level loading UI — wraps page.tsx in a <Suspense> boundary automatically.
// Server Component by default (no "use client" needed).

function SidebarSkeleton() {
  return (
    <Box
      sx={{
        width: 240,
        height: "100vh",
        flexShrink: 0,
        borderRight: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
        px: 2,
        py: 3,
        display: { xs: "none", md: "flex" },
        flexDirection: "column",
        gap: 1,
      }}
    >
      {/* Logo area */}
      <Skeleton variant="rectangular" width={120} height={32} sx={{ borderRadius: 1.5, mb: 2 }} />

      {/* Nav items */}
      {Array.from({ length: 6 }).map((_, i) => (
        <Box key={i} sx={{ display: "flex", alignItems: "center", gap: 1.5, px: 1, py: 0.5 }}>
          <Skeleton variant="circular" width={20} height={20} />
          <Skeleton variant="text" width={`${60 + i * 8}px`} height={18} sx={{ borderRadius: 1 }} />
        </Box>
      ))}

      <Box sx={{ mt: "auto" }}>
        <Skeleton variant="rectangular" height={44} sx={{ borderRadius: 1.5 }} />
      </Box>
    </Box>
  );
}

function HeaderSkeleton() {
  return (
    <Box
      sx={{
        height: 64,
        borderBottom: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
        display: "flex",
        alignItems: "center",
        px: 3,
        gap: 2,
      }}
    >
      <Skeleton variant="text" width={180} height={22} sx={{ borderRadius: 1 }} />
      <Box sx={{ ml: "auto", display: "flex", gap: 1.5 }}>
        <Skeleton variant="circular" width={36} height={36} />
        <Skeleton variant="circular" width={36} height={36} />
        <Skeleton variant="circular" width={36} height={36} />
      </Box>
    </Box>
  );
}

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
      <Box sx={{ display: "flex", gap: 2, mb: 1.5, pb: 1.5, borderBottom: "1px solid", borderColor: "divider" }}>
        {[100, 140, 80, 100].map((w, i) => (
          <Skeleton key={i} variant="text" width={w} height={14} sx={{ borderRadius: 1 }} />
        ))}
      </Box>
      {/* Rows */}
      {Array.from({ length: 5 }).map((_, i) => (
        <Box key={i} sx={{ display: "flex", gap: 2, py: 1.25, borderBottom: "1px solid", borderColor: "divider" }}>
          {[100, 140, 80, 100].map((w, j) => (
            <Skeleton key={j} variant="text" width={w} height={14} sx={{ borderRadius: 1 }} />
          ))}
        </Box>
      ))}
    </Box>
  );
}

export default function Loading() {
  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "background.default" }}>
      <SidebarSkeleton />

      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <HeaderSkeleton />

        {/* Main content area */}
        <Box
          sx={{
            flex: 1,
            p: { xs: 2, md: 3 },
            overflow: "auto",
            display: "flex",
            flexDirection: "column",
            gap: 3,
          }}
        >
          {/* Page title */}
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
            {Array.from({ length: 4 }).map((_, i) => (
              <StatCardSkeleton key={i} />
            ))}
          </Box>

          {/* Charts row */}
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" }, gap: 2 }}>
            <ChartSkeleton />
            <ChartSkeleton />
          </Box>

          {/* Table */}
          <TableSkeleton />
        </Box>
      </Box>
    </Box>
  );
}
