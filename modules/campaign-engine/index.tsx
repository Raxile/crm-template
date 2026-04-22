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
  InputAdornment,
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
import type { CampaignStatus, CampaignType } from "./types";

interface Campaign {
  id: number;
  campaignName: string;
  campaignType: CampaignType;
  status: CampaignStatus;
  owner: string;
  segment: string;
  channels: string;
  sentCount: number;
  openRate: number;
  createdAt: string;
  scheduledAt: string;
}

const DUMMY_CAMPAIGNS: Campaign[] = [
  {
    id: 1,
    campaignName: "Welcome Bonus Blast",
    campaignType: "One-shot broadcast",
    status: "Active",
    owner: "Alice Martin",
    segment: "New Registrations",
    channels: "Email, Push",
    sentCount: 12400,
    openRate: 38.2,
    createdAt: "2025-03-01T09:00:00Z",
    scheduledAt: "2025-03-05T10:00:00Z",
  },
  {
    id: 2,
    campaignName: "Deposit Drip Sequence",
    campaignType: "Drip sequence",
    status: "Active",
    owner: "Bob Chen",
    segment: "Inactive Depositors",
    channels: "Email, SMS",
    sentCount: 8750,
    openRate: 45.1,
    createdAt: "2025-03-10T11:30:00Z",
    scheduledAt: "2025-03-12T08:00:00Z",
  },
  {
    id: 3,
    campaignName: "VIP Reactivation A/B",
    campaignType: "A/B test",
    status: "Paused",
    owner: "Clara Díaz",
    segment: "VIP Churned",
    channels: "Email",
    sentCount: 3200,
    openRate: 52.7,
    createdAt: "2025-02-20T14:00:00Z",
    scheduledAt: "2025-02-25T09:00:00Z",
  },
  {
    id: 4,
    campaignName: "Weekend Promo Push",
    campaignType: "Recurring",
    status: "Active",
    owner: "David Kim",
    segment: "All Players",
    channels: "Push",
    sentCount: 31000,
    openRate: 22.4,
    createdAt: "2025-01-15T08:00:00Z",
    scheduledAt: "2025-01-20T17:00:00Z",
  },
  {
    id: 5,
    campaignName: "Churn Trigger Alert",
    campaignType: "Triggered / event-based",
    status: "Active",
    owner: "Eva Rossi",
    segment: "At-Risk Players",
    channels: "SMS, Push",
    sentCount: 5680,
    openRate: 61.3,
    createdAt: "2025-03-18T10:00:00Z",
    scheduledAt: "2025-03-18T10:00:00Z",
  },
  {
    id: 6,
    campaignName: "Spring Reload Offer",
    campaignType: "One-shot broadcast",
    status: "Draft",
    owner: "Felix Wang",
    segment: "Depositors – Last 90 Days",
    channels: "Email",
    sentCount: 0,
    openRate: 0,
    createdAt: "2025-04-01T13:00:00Z",
    scheduledAt: "2025-04-10T12:00:00Z",
  },
  {
    id: 7,
    campaignName: "Birthday Free Spin",
    campaignType: "Triggered / event-based",
    status: "Active",
    owner: "Grace Liu",
    segment: "All Players",
    channels: "Email, SMS",
    sentCount: 940,
    openRate: 73.5,
    createdAt: "2025-01-05T09:00:00Z",
    scheduledAt: "2025-01-05T09:00:00Z",
  },
  {
    id: 8,
    campaignName: "Loyalty Points Reminder",
    campaignType: "Recurring",
    status: "Archived",
    owner: "Hiro Tanaka",
    segment: "Loyalty Members",
    channels: "Push",
    sentCount: 21500,
    openRate: 29.8,
    createdAt: "2024-12-01T08:00:00Z",
    scheduledAt: "2024-12-01T08:00:00Z",
  },
];

const STATUS_COLOR_MAP: Record<
  CampaignStatus,
  "success" | "warning" | "error" | "default"
> = {
  Active: "success",
  Draft: "default",
  Paused: "warning",
  Archived: "error",
};

const TYPE_COLOR_MAP: Record<CampaignType, string> = {
  "One-shot broadcast": "primary",
  "Drip sequence": "secondary",
  "A/B test": "info",
  Recurring: "warning",
  "Triggered / event-based": "error",
};

const COLUMNS: TableColumn[] = [
  { key: "id", header: "Campaign Id", type: "text" },
  { key: "campaignName", header: "Campaign Name", type: "text", maxWidth: 220 },
  {
    key: "campaignType",
    header: "Type",
    type: "chip",
    getColor: (value) => TYPE_COLOR_MAP[value as CampaignType] ?? "default",
  },
  {
    key: "status",
    header: "Status",
    type: "chip",
    getColor: (value) => STATUS_COLOR_MAP[value as CampaignStatus] ?? "default",
  },
  { key: "owner", header: "Owner", type: "text" },
  { key: "segment", header: "Segment", type: "text", maxWidth: 200 },
  { key: "channels", header: "Channels", type: "text" },
  {
    key: "sentCount",
    header: "Sent",
    getValue: (v) => Number(v).toLocaleString(),
  },
  { key: "openRate", header: "Open Rate", getValue: (v) => `${v}%` },
  { key: "createdAt", header: "Created", type: "date" },
  { key: "scheduledAt", header: "Scheduled", type: "date" },
  { key: "actions", header: "Actions" },
];

const ACTIONS: TableAction[] = [
  { label: "Edit", icon: "ri-edit-line" },
  { label: "Duplicate", icon: "ri-file-copy-line" },
  { label: "Pause", icon: "ri-pause-circle-line" },
  { label: "Delete", icon: "ri-delete-bin-line" },
];

const ALL_STATUSES: (CampaignStatus | "All")[] = [
  "All",
  "Active",
  "Draft",
  "Paused",
  "Archived",
];

const getStatusChipColor = (
  s: CampaignStatus | "All",
): "primary" | "success" | "warning" | "error" | "default" => {
  if (s === "All") return "primary";
  if (s === "Active") return "success";
  if (s === "Paused") return "warning";
  if (s === "Archived") return "error";
  return "default";
};

interface StatCardProps {
  label: string;
  value: number;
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

const CampaignEngine = () => {
  const theme = useTheme();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<CampaignStatus | "All">(
    "All",
  );

  const stats = useMemo(
    () => ({
      total: DUMMY_CAMPAIGNS.length,
      active: DUMMY_CAMPAIGNS.filter((c) => c.status === "Active").length,
      paused: DUMMY_CAMPAIGNS.filter((c) => c.status === "Paused").length,
      draft: DUMMY_CAMPAIGNS.filter((c) => c.status === "Draft").length,
    }),
    [],
  );

  const filtered = useMemo(
    () =>
      DUMMY_CAMPAIGNS.filter((c) => {
        const matchesStatus =
          statusFilter === "All" || c.status === statusFilter;
        const q = search.toLowerCase();
        const matchesSearch =
          !q ||
          c.campaignName.toLowerCase().includes(q) ||
          c.owner.toLowerCase().includes(q) ||
          c.segment.toLowerCase().includes(q);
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
    console.log(`${action.label}:`, row["campaignName"]);
  };

  return (
    <>
      <PageHeader
        title="Campaign Engine"
        description="Create and manage targeted campaigns across channels."
        extra={
          <Link href="/campaign-engine/add">
            <Button variant="contained" startIcon={<AddIcon />} size="small">
              Create Campaign
            </Button>
          </Link>
        }
      />

      {/* Stat cards */}
      <Box sx={{ px: { xs: 2, md: 3 }, mb: 3 }}>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
          <StatCard
            label="Total Campaigns"
            value={stats.total}
            color={theme.palette.primary.main}
            icon="ri-megaphone-line"
          />
          <StatCard
            label="Active"
            value={stats.active}
            color={theme.palette.success.main}
            icon="ri-checkbox-circle-line"
          />
          <StatCard
            label="Paused"
            value={stats.paused}
            color={theme.palette.warning.main}
            icon="ri-pause-circle-line"
          />
          <StatCard
            label="Draft"
            value={stats.draft}
            color={theme.palette.text.disabled}
            icon="ri-draft-line"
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
              placeholder="Search campaigns…"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(0);
              }}
              sx={{ width: 260 }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <i
                        className="ri-search-line"
                        style={{ color: theme.palette.text.disabled }}
                      />
                    </InputAdornment>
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
            minWidth="1300px"
            tableId="campaign-listing"
            noCard
            showTotalRow
            totalColumns={{
              sentCount: "sum",
              openRate: (data) => {
                const rows = data.filter((r) => Number(r["openRate"]) > 0);
                if (!rows.length) return "0%";
                const avg =
                  rows.reduce((s, r) => s + Number(r["openRate"]), 0) /
                  rows.length;
                return `${avg.toFixed(1)}% avg`;
              },
            }}
          />
        </Card>
      </Box>
    </>
  );
};

export default CampaignEngine;
