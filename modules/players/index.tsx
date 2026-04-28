"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import PageHeader from "@/components/layout/PageHeader";
import {
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  TextField,
  Typography,
  alpha,
  useTheme,
} from "@mui/material";
import CommonTable from "@/components/ui/common-table";
import type { RowData, TableAction, TableColumn } from "@/components/ui/common-table/types";
import {
  DUMMY_PLAYERS,
  KYC_COLOR_MAP,
  AML_COLOR_MAP,
  STATUS_COLOR_MAP,
  fraudScoreColor,
} from "./data";
import type { AccountStatus, KycStatus, AmlRisk } from "./data";

const COLUMNS: TableColumn[] = [
  { key: "id", header: "Player ID", type: "text", isCopy: true, maxWidth: 120 },
  { key: "fullName", header: "Full Name", type: "text", maxWidth: 180 },
  { key: "email", header: "Email", type: "text", maxWidth: 220 },
  { key: "nationality", header: "Nationality", type: "text", maxWidth: 120 },
  { key: "brand", header: "Brand", type: "text", maxWidth: 130 },
  { key: "currency", header: "Currency", type: "text", maxWidth: 90 },
  {
    key: "realBalance",
    header: "Real Balance",
    type: "currency",
    currencySymbol: "$",
    maxWidth: 130,
  },
  {
    key: "bonusBalance",
    header: "Bonus Balance",
    type: "currency",
    currencySymbol: "$",
    maxWidth: 130,
  },
  {
    key: "kycStatus",
    header: "KYC Status",
    type: "chip",
    getColor: (v) => KYC_COLOR_MAP[v as KycStatus] ?? "default",
    maxWidth: 120,
  },
  {
    key: "pepFlag",
    header: "PEP",
    type: "chip",
    getValue: (v) => (v ? "Yes" : "No"),
    getColor: (v) => (v ? "error" : "success"),
    maxWidth: 80,
  },
  {
    key: "amlRisk",
    header: "AML Risk",
    type: "chip",
    getColor: (v) => AML_COLOR_MAP[v as AmlRisk] ?? "default",
    maxWidth: 100,
  },
  {
    key: "fraudScore",
    header: "Fraud Score",
    type: "chip",
    getValue: (v) => `${v}/100`,
    getColor: (v) => fraudScoreColor(Number(v)),
    maxWidth: 110,
  },
  {
    key: "accountStatus",
    header: "Status",
    type: "chip",
    getColor: (v) => STATUS_COLOR_MAP[v as AccountStatus] ?? "default",
    maxWidth: 130,
  },
  { key: "registeredAt", header: "Registered", type: "date", maxWidth: 130 },
  { key: "actions", header: "Actions" },
];

const ACTIONS: TableAction[] = [
  { label: "View Profile", icon: "ri-user-line" },
  { label: "Edit", icon: "ri-edit-line" },
  { label: "Flag", icon: "ri-flag-line" },
];

const ALL_STATUSES: (AccountStatus | "All")[] = [
  "All",
  "Active",
  "Suspended",
  "Self-Excluded",
  "Dormant",
];

const getStatusChipColor = (
  s: AccountStatus | "All",
): "primary" | "success" | "warning" | "error" | "default" => {
  if (s === "All") return "primary";
  return STATUS_COLOR_MAP[s] ?? "default";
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
      sx={{ display: "flex", alignItems: "center", gap: 2, py: "14px !important" }}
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

const PlayersModule = () => {
  const theme = useTheme();
  const router = useRouter();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<AccountStatus | "All">("All");

  const stats = useMemo(() => {
    const active = DUMMY_PLAYERS.filter((p) => p.accountStatus === "Active");
    const highRisk = DUMMY_PLAYERS.filter((p) => p.amlRisk === "High");
    const kycPending = DUMMY_PLAYERS.filter(
      (p) => p.kycStatus === "Pending" || p.kycStatus === "Not Started",
    );
    return {
      total: DUMMY_PLAYERS.length,
      active: active.length,
      highRisk: highRisk.length,
      kycPending: kycPending.length,
    };
  }, []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return DUMMY_PLAYERS.filter((p) => {
      const matchesStatus =
        statusFilter === "All" || p.accountStatus === statusFilter;
      const matchesSearch =
        !q ||
        p.fullName.toLowerCase().includes(q) ||
        p.email.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q) ||
        p.nationality.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [search, statusFilter]);

  const paginatedData = useMemo(
    () => filtered.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage) as unknown as RowData[],
    [filtered, page, rowsPerPage],
  );

  const handleActionClick = (action: TableAction, row: RowData) => {
    if (action.label === "View Profile") {
      router.push(`/players/${String(row["id"])}`);
    }
  };

  return (
    <>
      <PageHeader
        title="Player Insights"
        description="360° unified view of all registered players across brands."
        tag={`${DUMMY_PLAYERS.length} Players`}
      />

      <Box sx={{ px: { xs: 2, md: 3 }, mb: 3 }}>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
          <StatCard
            label="Total Players"
            value={stats.total.toLocaleString()}
            color={theme.palette.primary.main}
            icon="ri-group-line"
          />
          <StatCard
            label="Active"
            value={stats.active.toLocaleString()}
            color={theme.palette.success.main}
            icon="ri-user-follow-line"
          />
          <StatCard
            label="High AML Risk"
            value={stats.highRisk.toLocaleString()}
            color={theme.palette.error.main}
            icon="ri-shield-cross-line"
          />
          <StatCard
            label="KYC Pending"
            value={stats.kycPending.toLocaleString()}
            color={theme.palette.warning.main}
            icon="ri-file-warning-line"
          />
        </Stack>
      </Box>

      <Box sx={{ px: { xs: 2, md: 3 } }}>
        <Card
          sx={{
            borderRadius: 2,
            boxShadow: "none",
            border: `1px solid ${theme.palette.divider}`,
            overflow: "clip",
          }}
        >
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
              placeholder="Search by name, email, ID, brand…"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(0);
              }}
              sx={{ width: 300 }}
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
                  sx={{ cursor: "pointer", fontWeight: statusFilter === s ? 600 : 400 }}
                />
              ))}
            </Stack>

            <Box sx={{ ml: "auto" }}>
              <Typography variant="caption" color="text.secondary">
                {filtered.length} result{filtered.length === 1 ? "" : "s"}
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
            minWidth="1800px"
            tableId="player-listing"
            noCard
          />
        </Card>
      </Box>
    </>
  );
};

export default PlayersModule;
