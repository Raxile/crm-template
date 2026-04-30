import type { CampaignStatus, CampaignType } from '../types';

export interface Campaign {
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

export const DUMMY_CAMPAIGNS: Campaign[] = [
  {
    id: 1,
    campaignName: 'Welcome Bonus Blast',
    campaignType: 'One-shot broadcast',
    status: 'Active',
    owner: 'Alice Martin',
    segment: 'New Registrations',
    channels: 'Email, Push',
    sentCount: 12400,
    openRate: 38.2,
    createdAt: '2025-03-01T09:00:00Z',
    scheduledAt: '2025-03-05T10:00:00Z',
  },
  {
    id: 2,
    campaignName: 'Deposit Drip Sequence',
    campaignType: 'Drip sequence',
    status: 'Active',
    owner: 'Bob Chen',
    segment: 'Inactive Depositors',
    channels: 'Email, SMS',
    sentCount: 8750,
    openRate: 45.1,
    createdAt: '2025-03-10T11:30:00Z',
    scheduledAt: '2025-03-12T08:00:00Z',
  },
  {
    id: 3,
    campaignName: 'VIP Reactivation A/B',
    campaignType: 'A/B test',
    status: 'Paused',
    owner: 'Clara Díaz',
    segment: 'VIP Churned',
    channels: 'Email',
    sentCount: 3200,
    openRate: 52.7,
    createdAt: '2025-02-20T14:00:00Z',
    scheduledAt: '2025-02-25T09:00:00Z',
  },
  {
    id: 4,
    campaignName: 'Weekend Promo Push',
    campaignType: 'Recurring',
    status: 'Active',
    owner: 'David Kim',
    segment: 'All Players',
    channels: 'Push',
    sentCount: 31000,
    openRate: 22.4,
    createdAt: '2025-01-15T08:00:00Z',
    scheduledAt: '2025-01-20T17:00:00Z',
  },
  {
    id: 5,
    campaignName: 'Churn Trigger Alert',
    campaignType: 'Triggered / event-based',
    status: 'Active',
    owner: 'Eva Rossi',
    segment: 'At-Risk Players',
    channels: 'SMS, Push',
    sentCount: 5680,
    openRate: 61.3,
    createdAt: '2025-03-18T10:00:00Z',
    scheduledAt: '2025-03-18T10:00:00Z',
  },
  {
    id: 6,
    campaignName: 'Spring Reload Offer',
    campaignType: 'One-shot broadcast',
    status: 'Draft',
    owner: 'Felix Wang',
    segment: 'Depositors – Last 90 Days',
    channels: 'Email',
    sentCount: 0,
    openRate: 0,
    createdAt: '2025-04-01T13:00:00Z',
    scheduledAt: '2025-04-10T12:00:00Z',
  },
  {
    id: 7,
    campaignName: 'Birthday Free Spin',
    campaignType: 'Triggered / event-based',
    status: 'Active',
    owner: 'Grace Liu',
    segment: 'All Players',
    channels: 'Email, SMS',
    sentCount: 940,
    openRate: 73.5,
    createdAt: '2025-01-05T09:00:00Z',
    scheduledAt: '2025-01-05T09:00:00Z',
  },
  {
    id: 8,
    campaignName: 'Loyalty Points Reminder',
    campaignType: 'Recurring',
    status: 'Archived',
    owner: 'Hiro Tanaka',
    segment: 'Loyalty Members',
    channels: 'Push',
    sentCount: 21500,
    openRate: 29.8,
    createdAt: '2024-12-01T08:00:00Z',
    scheduledAt: '2024-12-01T08:00:00Z',
  },
];
