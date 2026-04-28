"use client";

import { useState, useMemo } from "react";
import AddIcon from "@mui/icons-material/Add";
import PageHeader from "@/components/layout/PageHeader";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  TextField,
  Typography,
  useTheme,
  alpha,
} from "@mui/material";
import Link from "next/link";
import CommonTable from "@/components/ui/common-table";
import type {
  TableColumn,
  TableAction,
  RowData,
} from "@/components/ui/common-table/types";

type SegmentType = "rule_based" | "real_time" | "ai_based";
type SegmentStatus = "Active" | "Draft" | "Paused" | "Archived";
type RefreshType = "Static" | "Daily" | "Real-time" | "Weekly";

interface Segment {
  id: string;
  name: string;
  owner: string;
  segmentType: SegmentType;
  status: SegmentStatus;
  productVertical: string;
  refreshType: RefreshType;
  playerCount: number;
  entryRate: number;
  exitRate: number;
  createdAt: string;
  lastRefreshed: string;
}

const DUMMY_SEGMENTS: Segment[] = [
  {
    id: "SEG-001",
    name: "High-Value Depositors",
    owner: "Alice Martin",
    segmentType: "rule_based",
    status: "Active",
    productVertical: "Casino",
    refreshType: "Daily",
    playerCount: 14820,
    entryRate: 3.2,
    exitRate: 1.1,
    createdAt: "2025-01-10T08:00:00Z",
    lastRefreshed: "2025-04-20T02:00:00Z",
  },
  {
    id: "SEG-002",
    name: "Churn Risk — 30d Inactive",
    owner: "Bob Chen",
    segmentType: "ai_based",
    status: "Active",
    productVertical: "Sports",
    refreshType: "Real-time",
    playerCount: 8430,
    entryRate: 5.7,
    exitRate: 2.4,
    createdAt: "2025-02-01T09:00:00Z",
    lastRefreshed: "2025-04-21T00:01:00Z",
  },
  {
    id: "SEG-003",
    name: "VIP Tier 3+",
    owner: "Clara Díaz",
    segmentType: "rule_based",
    status: "Active",
    productVertical: "Casino",
    refreshType: "Daily",
    playerCount: 2150,
    entryRate: 0.8,
    exitRate: 0.3,
    createdAt: "2025-01-05T11:00:00Z",
    lastRefreshed: "2025-04-20T02:00:00Z",
  },
  {
    id: "SEG-004",
    name: "Live Bet Enthusiasts",
    owner: "David Kim",
    segmentType: "real_time",
    status: "Active",
    productVertical: "Sports",
    refreshType: "Real-time",
    playerCount: 6780,
    entryRate: 12.4,
    exitRate: 10.1,
    createdAt: "2025-02-15T10:00:00Z",
    lastRefreshed: "2025-04-21T00:05:00Z",
  },
  {
    id: "SEG-005",
    name: "KYC Incomplete",
    owner: "Eva Rossi",
    segmentType: "rule_based",
    status: "Active",
    productVertical: "All",
    refreshType: "Daily",
    playerCount: 3910,
    entryRate: 6.1,
    exitRate: 4.8,
    createdAt: "2025-03-01T08:00:00Z",
    lastRefreshed: "2025-04-20T02:00:00Z",
  },
  {
    id: "SEG-006",
    name: "LTV Prediction — Top 10%",
    owner: "Felix Wang",
    segmentType: "ai_based",
    status: "Active",
    productVertical: "Casino",
    refreshType: "Weekly",
    playerCount: 5500,
    entryRate: 1.2,
    exitRate: 0.9,
    createdAt: "2025-01-20T09:00:00Z",
    lastRefreshed: "2025-04-14T02:00:00Z",
  },
  {
    id: "SEG-007",
    name: "New Registrations — 7d",
    owner: "Grace Liu",
    segmentType: "real_time",
    status: "Active",
    productVertical: "All",
    refreshType: "Real-time",
    playerCount: 1240,
    entryRate: 18.3,
    exitRate: 16.4,
    createdAt: "2025-01-01T00:00:00Z",
    lastRefreshed: "2025-04-21T00:10:00Z",
  },
  {
    id: "SEG-008",
    name: "Bonus Abusers Watchlist",
    owner: "Hiro Tanaka",
    segmentType: "ai_based",
    status: "Paused",
    productVertical: "All",
    refreshType: "Daily",
    playerCount: 870,
    entryRate: 0.4,
    exitRate: 0.2,
    createdAt: "2025-03-10T14:00:00Z",
    lastRefreshed: "2025-04-18T02:00:00Z",
  },
  {
    id: "SEG-009",
    name: "Q1 Promo Responders",
    owner: "Alice Martin",
    segmentType: "rule_based",
    status: "Archived",
    productVertical: "Sports",
    refreshType: "Static",
    playerCount: 9200,
    entryRate: 0,
    exitRate: 0,
    createdAt: "2025-01-01T00:00:00Z",
    lastRefreshed: "2025-03-31T00:00:00Z",
  },
  {
    id: "SEG-010",
    name: "Weekend Warriors Draft",
    owner: "Bob Chen",
    segmentType: "rule_based",
    status: "Draft",
    productVertical: "Casino",
    refreshType: "Weekly",
    playerCount: 0,
    entryRate: 0,
    exitRate: 0,
    createdAt: "2025-04-15T13:00:00Z",
    lastRefreshed: "2025-04-15T13:00:00Z",
  },
];

const STATUS_COLOR_MAP: Record<
  SegmentStatus,
  "success" | "warning" | "error" | "default"
> = {
  Active: "success",
  Draft: "default",
  Paused: "warning",
  Archived: "error",
};

const TYPE_LABEL_MAP: Record<SegmentType, string> = {
  rule_based: "Rule-based",
  real_time: "Real-time",
  ai_based: "AI-based",
};

const TYPE_COLOR_MAP: Record<SegmentType, string> = {
  rule_based: "primary",
  real_time: "success",
  ai_based: "secondary",
};

const REFRESH_COLOR_MAP: Record<RefreshType, string> = {
  Static: "default",
  Daily: "info",
  Weekly: "warning",
  "Real-time": "success",
};

const COLUMNS: TableColumn[] = [
  { key: "id", header: "Segment ID", type: "text", isCopy: true },
  { key: "name", header: "Segment Name", type: "text", maxWidth: 240 },
  {
    key: "segmentType",
    header: "Type",
    type: "chip",
    getValue: (v) => TYPE_LABEL_MAP[v as SegmentType] ?? String(v),
    getColor: (v) => TYPE_COLOR_MAP[v as SegmentType] ?? "default",
  },
  {
    key: "status",
    header: "Status",
    type: "chip",
    getColor: (v) => STATUS_COLOR_MAP[v as SegmentStatus] ?? "default",
  },
  { key: "owner", header: "Owner", type: "text" },
  { key: "productVertical", header: "Vertical", type: "text" },
  {
    key: "refreshType",
    header: "Refresh",
    type: "chip",
    getColor: (v) => REFRESH_COLOR_MAP[v as RefreshType] ?? "default",
  },
  {
    key: "playerCount",
    header: "Players",
    getValue: (v) => Number(v).toLocaleString(),
  },
  {
    key: "entryRate",
    header: "Entry Rate",
    getValue: (v) => (Number(v) > 0 ? `${v}%` : "—"),
  },
  {
    key: "exitRate",
    header: "Exit Rate",
    getValue: (v) => (Number(v) > 0 ? `${v}%` : "—"),
  },
  { key: "lastRefreshed", header: "Last Refreshed", type: "date" },
  { key: "createdAt", header: "Created", type: "date" },
  { key: "actions", header: "Actions" },
];

const ACTIONS: TableAction[] = [
  { label: "View", icon: "ri-eye-line" },
  { label: "Edit", icon: "ri-edit-line" },
  { label: "Duplicate", icon: "ri-file-copy-line" },
  { label: "Delete", icon: "ri-delete-bin-line" },
];

const ALL_STATUSES: (SegmentStatus | "All")[] = [
  "All",
  "Active",
  "Draft",
  "Paused",
  "Archived",
];

const getStatusChipColor = (
  s: SegmentStatus | "All",
): "primary" | "success" | "warning" | "error" | "default" => {
  if (s === "All") return "primary";
  if (s === "Active") return "success";
  if (s === "Paused") return "warning";
  if (s === "Archived") return "error";
  return "default";
};

interface StatCardProps {
  label: string;
  value: string | number;
  color: string;
  icon: string;
}

const StatCard = ({ label, value, color, icon }: StatCardProps) => (
  <Card
    sx={{
      flex: 1,
      border: `1px solid ${alpha(color, 0.2)}`,
      boxShadow: "none",
      borderRadius: 2,
    }}
  >
    <CardContent
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 2,
        py: "14px !important",
      }}
    >
      <Box
        sx={{
          width: 44,
          height: 44,
          borderRadius: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: alpha(color, 0.12),
          color,
          flexShrink: 0,
          fontSize: 20,
        }}
      >
        <i className={icon} />
      </Box>
      <Box>
        <Typography variant="h5" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
          {value}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {label}
        </Typography>
      </Box>
    </CardContent>
  </Card>
);

const SegmentEngine = () => {
  const theme = useTheme();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<SegmentStatus | "All">(
    "All",
  );

  const stats = useMemo(() => {
    const active = DUMMY_SEGMENTS.filter((s) => s.status === "Active");
    return {
      total: DUMMY_SEGMENTS.length,
      active: active.length,
      realTime: DUMMY_SEGMENTS.filter((s) => s.refreshType === "Real-time")
        .length,
      totalPlayers: active.reduce((sum, s) => sum + s.playerCount, 0),
    };
  }, []);

  const filtered = useMemo(
    () =>
      DUMMY_SEGMENTS.filter((s) => {
        const matchesStatus =
          statusFilter === "All" || s.status === statusFilter;
        const q = search.toLowerCase();
        const matchesSearch =
          !q ||
          s.name.toLowerCase().includes(q) ||
          s.id.toLowerCase().includes(q) ||
          s.owner.toLowerCase().includes(q) ||
          TYPE_LABEL_MAP[s.segmentType].toLowerCase().includes(q);
        return matchesStatus && matchesSearch;
      }),
    [search, statusFilter],
  );

  const paginatedData = useMemo(
    () =>
      filtered.slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage,
      ) as unknown as RowData[],
    [filtered, page, rowsPerPage],
  );

  const handleActionClick = (action: TableAction, row: RowData) => {
    console.log(`${action.label}:`, row["name"]);
  };

  return (
    <>
      <PageHeader
        title="Segment Engine"
        description="Create and manage user segments for targeted campaigns."
        extra={
          <Link href="/segment-engine/add">
            <Button variant="contained" startIcon={<AddIcon />} size="small">
              Create Segment
            </Button>
          </Link>
        }
      />

      {/* Stat cards */}
      <Box sx={{ px: { xs: 2, md: 3 }, mb: 3 }}>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
          <StatCard
            label="Total Segments"
            value={stats.total}
            color={theme.palette.primary.main}
            icon="ri-filter-3-line"
          />
          <StatCard
            label="Active"
            value={stats.active}
            color={theme.palette.success.main}
            icon="ri-checkbox-circle-line"
          />
          <StatCard
            label="Real-time"
            value={stats.realTime}
            color={theme.palette.secondary.main}
            icon="ri-flashlight-line"
          />
          <StatCard
            label="Active Players"
            value={stats.totalPlayers.toLocaleString()}
            color={theme.palette.info.main}
            icon="ri-group-line"
          />
        </Stack>
      </Box>

      {/* Table card */}
      <Box sx={{ px: { xs: 2, md: 3 } }}>
        <Card
          sx={{
            borderRadius: 2,
            boxShadow: "none",
            border: `1px solid ${theme.palette.divider}`,
            overflow: "clip",
          }}
        >
          {/* Toolbar */}
          <Box
            sx={{
              px: 2,
              py: 1.5,
              display: "flex",
              alignItems: "center",
              gap: 2,
              flexWrap: "wrap",
              borderBottom: `1px solid ${theme.palette.divider}`,
            }}
          >
            <TextField
              size="small"
              placeholder="Search segments…"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(0);
              }}
              sx={{ width: 260 }}
              slotProps={{
                input: {
                  startAdornment: (
                    <Box
                      component="span"
                      sx={{ mr: 1, color: "text.disabled", display: "flex" }}
                    >
                      <i className="ri-search-line" />
                    </Box>
                  ),
                },
              }}
            />

            <Divider orientation="vertical" flexItem />

            <Stack direction="row" spacing={0.75} sx={{ flexWrap: "wrap" }}>
              {ALL_STATUSES.map((s) => (
                <Chip
                  key={s}
                  label={s}
                  size="small"
                  onClick={() => {
                    setStatusFilter(s);
                    setPage(0);
                  }}
                  variant={statusFilter === s ? "filled" : "outlined"}
                  color={getStatusChipColor(s)}
                  sx={{
                    cursor: "pointer",
                    fontWeight: statusFilter === s ? 600 : 400,
                  }}
                />
              ))}
            </Stack>

            <Box sx={{ ml: "auto" }}>
              <Typography variant="caption" color="text.secondary">
                {filtered.length} result{filtered.length !== 1 ? "s" : ""}
              </Typography>
            </Box>
          </Box>

          <CommonTable
            columns={COLUMNS}
            data={paginatedData}
            actions={ACTIONS}
            onActionClick={handleActionClick}
            page={page}
            rowsPerPage={rowsPerPage}
            totalRows={filtered.length}
            onPageChange={setPage}
            onRowsPerPageChange={(rpp) => {
              setRowsPerPage(rpp);
              setPage(0);
            }}
            stickyActions
            minWidth="1500px"
            tableId="segment-listing"
            noCard
            showTotalRow
            totalColumns={{
              playerCount: "sum",
            }}
          />
        </Card>
      </Box>
    </>
  );
};

export default SegmentEngine;
