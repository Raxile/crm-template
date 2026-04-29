'use client';

import { useState, useMemo } from 'react';
import type { TemplateType } from '../types';

export interface TemplateListFilters {
  search: string;
  isActive: 'all' | 'active' | 'inactive';
  isPrimary: 'all' | 'true' | 'false';
  eventType: string;
  category: string;
}

const DEFAULT_FILTERS: TemplateListFilters = {
  search: '',
  isActive: 'all',
  isPrimary: 'all',
  eventType: '',
  category: '',
};

const useTemplateList = () => {
  const [activeTab, setActiveTab] = useState<TemplateType>('email');
  const [filters, setFilters] = useState<TemplateListFilters>(DEFAULT_FILTERS);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleTabChange = (_: React.SyntheticEvent, newTab: TemplateType) => {
    setActiveTab(newTab);
    setFilters(DEFAULT_FILTERS);
    setPage(0);
  };

  const filterChange = (key: keyof TemplateListFilters, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(0);
  };

  const clearFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setPage(0);
  };

  const hasActiveFilters = useMemo(
    () =>
      filters.search !== '' ||
      filters.isActive !== 'all' ||
      filters.isPrimary !== 'all' ||
      filters.eventType !== '' ||
      filters.category !== '',
    [filters],
  );

  return {
    activeTab,
    filters,
    page,
    rowsPerPage,
    hasActiveFilters,
    handleTabChange,
    filterChange,
    clearFilters,
    setPage,
    setRowsPerPage,
  };
};

export default useTemplateList;
