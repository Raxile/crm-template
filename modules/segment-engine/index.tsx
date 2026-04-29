'use client';

import { useState, useMemo, useCallback } from 'react';
import AddIcon from '@mui/icons-material/Add';
import PageHeader from '@/components/layout/PageHeader';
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
} from '@mui/material';
import Link from 'next/link';
import CommonTable from '@/components/ui/common-table';
import DeleteModal from '@/components/ui/Modal/DeleteModal';
import type { TableAction, RowData } from '@/components/ui/common-table/types';
import type { StatCardProps, SegmentStatus } from './types';
import {
  DUMMY_SEGMENTS,
  TYPE_LABEL_MAP,
  COLUMNS,
  ACTIONS,
  ALL_STATUSES,
  getStatusChipColor,
} from './constant/segments';

const StatCard = ({ label, value, color, icon }: StatCardProps) => (
  <Card
    sx={{
      flex: 1,
      border: `1px solid ${alpha(color, 0.2)}`,
      boxShadow: 'none',
      borderRadius: 2,
    }}
  >
    <CardContent
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        py: '14px !important',
      }}
    >
      <Box
        sx={{
          width: 44,
          height: 44,
          borderRadius: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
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
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<SegmentStatus | 'All'>('All');
  const [segments, setSegments] = useState(DUMMY_SEGMENTS);
  const [deleteRow, setDeleteRow] = useState<RowData | null>(null);

  const stats = useMemo(() => {
    const active = segments.filter((s) => s.status === 'Active');
    return {
      total: segments.length,
      active: active.length,
      realTime: segments.filter((s) => s.refreshType === 'Real-time').length,
      totalPlayers: active.reduce((sum, s) => sum + s.playerCount, 0),
    };
  }, [segments]);

  const filtered = useMemo(
    () =>
      segments.filter((s) => {
        const matchesStatus = statusFilter === 'All' || s.status === statusFilter;
        const q = search.toLowerCase();
        const matchesSearch =
          !q ||
          s.name.toLowerCase().includes(q) ||
          s.id.toLowerCase().includes(q) ||
          s.owner.toLowerCase().includes(q) ||
          TYPE_LABEL_MAP[s.segmentType].toLowerCase().includes(q);
        return matchesStatus && matchesSearch;
      }),
    [segments, search, statusFilter],
  );

  const paginatedData = useMemo(
    () =>
      filtered.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage) as unknown as RowData[],
    [filtered, page, rowsPerPage],
  );

  const handleActionClick = useCallback(
    (action: TableAction, row: RowData) => {
      if (action.label === 'Delete') {
        setDeleteRow(row);
        return;
      }
      console.warn(`${action.label}:`, row['name']);
    },
    [segments],
  );

  const handleDeleteConfirm = useCallback(() => {
    if (deleteRow) {
      setSegments((prev) => prev.filter((s) => s.id !== deleteRow['id']));
    }
    setDeleteRow(null);
  }, [deleteRow]);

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
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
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
            boxShadow: 'none',
            border: `1px solid ${theme.palette.divider}`,
            overflow: 'clip',
          }}
        >
          {/* Toolbar */}
          <Box
            sx={{
              px: 2,
              py: 1.5,
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              flexWrap: 'wrap',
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
                    <Box component="span" sx={{ mr: 1, color: 'text.disabled', display: 'flex' }}>
                      <i className="ri-search-line" />
                    </Box>
                  ),
                },
              }}
            />

            <Divider orientation="vertical" flexItem />

            <Stack direction="row" spacing={0.75} sx={{ flexWrap: 'wrap' }}>
              {ALL_STATUSES.map((s) => (
                <Chip
                  key={s}
                  label={s}
                  size="small"
                  onClick={() => {
                    setStatusFilter(s);
                    setPage(0);
                  }}
                  variant={statusFilter === s ? 'filled' : 'outlined'}
                  color={getStatusChipColor(s)}
                  sx={{
                    cursor: 'pointer',
                    fontWeight: statusFilter === s ? 600 : 400,
                  }}
                />
              ))}
            </Stack>

            <Box sx={{ ml: 'auto' }}>
              <Typography variant="caption" color="text.secondary">
                {filtered.length} result{filtered.length !== 1 ? 's' : ''}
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
              playerCount: 'sum',
            }}
          />
        </Card>
      </Box>

      <DeleteModal
        open={!!deleteRow}
        onClose={() => setDeleteRow(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Segment"
        {...(deleteRow?.['name'] ? { itemName: deleteRow['name'] as string } : {})}
      />
    </>
  );
};

export default SegmentEngine;
