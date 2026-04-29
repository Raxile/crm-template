import type {
  Field,
  FilterOption,
  GroupByOption,
  PersonOption,
  SortOption,
} from '../types/data-toolbar';

export const FILTER_OPTIONS: FilterOption[] = [
  { id: 'status_active', label: 'Status is Active', group: 'Status' },
  { id: 'status_done', label: 'Status is Done', group: 'Status' },
  { id: 'priority_high', label: 'Priority is High', group: 'Priority' },
  { id: 'priority_critical', label: 'Priority is Critical', group: 'Priority' },
  { id: 'assignee_me', label: 'Assigned to me', group: 'Assignee' },
  { id: 'due_overdue', label: 'Due date is overdue', group: 'Due Date' },
];

export const SORT_OPTIONS: SortOption[] = [
  { id: 'created_at', label: 'Created At' },
  { id: 'priority', label: 'Priority' },
  { id: 'due_date', label: 'Due Date' },
  { id: 'name', label: 'Name' },
];

export const GROUP_BY_OPTIONS: GroupByOption[] = [
  { id: 'status', label: 'Status' },
  { id: 'priority', label: 'Priority' },
  { id: 'assignee', label: 'Assignee' },
  { id: 'team', label: 'Team' },
  { id: 'sprint', label: 'Sprint' },
];

export const PEOPLE_OPTIONS: PersonOption[] = [
  { id: '1', name: 'Alice Martin', initials: 'AM', color: '#5b68d4' },
  { id: '2', name: 'Bob Chen', initials: 'BC', color: '#e2445c' },
  { id: '3', name: 'Clara Diaz', initials: 'CD', color: '#00c875' },
  { id: '4', name: 'David Kim', initials: 'DK', color: '#ff7575' },
  { id: '5', name: 'Emma Wilson', initials: 'EW', color: '#9d50dd' },
];

export const FIELD_OPTIONS: Field[] = [
  { id: 'id', label: 'ID' },
  { id: 'status', label: 'Status' },
  { id: 'priority', label: 'Priority' },
  { id: 'assignee', label: 'Assignee' },
  { id: 'due_date', label: 'Due Date' },
  { id: 'team', label: 'Team' },
  { id: 'tags', label: 'Tags' },
  { id: 'timeline', label: 'Timeline' },
];

export const DEFAULT_SORT_DIRECTIONS: Record<string, 'asc' | 'desc'> = {
  created_at: 'desc',
  priority: 'asc',
  due_date: 'asc',
  name: 'asc',
};
