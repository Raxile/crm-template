export type SegmentType = 'rule_based' | 'real_time' | 'ai_based';
export type SegmentStatus = 'Active' | 'Draft' | 'Paused' | 'Archived';
export type RefreshType = 'Static' | 'Daily' | 'Real-time' | 'Weekly';

export interface Segment {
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

export interface StatCardProps {
  label: string;
  value: string | number;
  color: string;
  icon: string;
}
