'use client';

import PageHeader from '@/components/layout/PageHeader';
import { Box, Card, CardContent, Chip, Stack, Typography, useTheme, alpha } from '@mui/material';
import DataToolbar from '@/components/ui/data-toolbar/DataToolbar';
import CommonTable from '@/components/ui/common-table';
import DeleteModal from '@/components/ui/Modal/DeleteModal';
import type { StatCardProps } from './types';
import {
  COLUMNS,
  ACTIONS,
  ALL_STATUSES,
  getStatusChipColor,
  SEGMENT_FILTER_CONFIG,
} from './constant/segments';
import useSegment from './hooks/useSegment';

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
  const {
    page,
    rowsPerPage,
    statusFilter,
    filterState,
    deleteRow,
    hiddenColumns,
    sortKey,
    sortOrder,
    stats,
    filtered,
    paginatedData,
    setPage,
    setRowsPerPage,
    setSearch,
    setStatusFilter,
    setFilterState,
    setHiddenColumns,
    setDeleteRow,
    handleSortChange,
    handleSortApply,
    handleApplyFilters,
    handleResetFilters,
    handleActionClick,
    handleDeleteConfirm,
    navigateToAdd,
  } = useSegment();

  return (
    <>
      <PageHeader
        title="Segment Engine"
        description="Create and manage user segments for targeted campaigns."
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
          <DataToolbar
            onNewTicket={navigateToAdd}
            onSearch={(text) => {
              setSearch(text);
              setPage(0);
            }}
            columns={COLUMNS}
            onHiddenColumnsChange={setHiddenColumns}
            onSortChange={handleSortApply}
            sortKey={sortKey}
            sortOrder={sortOrder}
            filterConfig={SEGMENT_FILTER_CONFIG}
            filterState={filterState}
            setFilterState={setFilterState}
            onApplyFilters={handleApplyFilters}
            onResetFilters={handleResetFilters}
          />

          {/* Status filter + result count */}
          <Box
            sx={{
              px: 2,
              py: 1,
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              flexWrap: 'wrap',
              borderBottom: `1px solid ${theme.palette.divider}`,
            }}
          >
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
                  sx={{ cursor: 'pointer', fontWeight: statusFilter === s ? 600 : 400 }}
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
            columns={COLUMNS.filter((c) => !hiddenColumns.includes(c.key))}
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
            sortKey={sortKey}
            sortOrder={sortOrder}
            onSortChange={handleSortChange}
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
