export type PeriodFilter = '7d' | '30d' | '12m';

export type ActivityStatus = 'Selesai' | 'Proses' | 'Tertunda' | 'Dibatalkan';

export interface NavItem {
  id: string;
  label: string;
  href: string;
  badge?: string;
  platform?: 'Web' | 'Mobile';
  description?: string;
  external?: boolean;
}

export interface UserProfile {
  name: string;
  role: string;
  email: string;
  department: string;
  initials: string;
  avatarColor: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  unread: boolean;
  type: 'info' | 'success' | 'warning';
}

export interface StatCardData {
  id: string;
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  iconName: 'wallet' | 'users' | 'briefcase' | 'activity';
  accentColor: 'indigo' | 'emerald' | 'amber' | 'sky';
  sparkline: { value: number }[];
}

export interface ActivityTrendPoint {
  label: string;
  aktivitas: number;
  target: number;
}

export interface ComparisonBarPoint {
  label: string;
  operasional: number;
  pengembangan: number;
}

export interface CategoryDistributionPoint {
  name: string;
  value: number;
  color: string;
}

export interface AnalyticsDataset {
  trend: ActivityTrendPoint[];
  comparison: ComparisonBarPoint[];
  distribution: CategoryDistributionPoint[];
}

export interface ActivityRecord {
  id: string;
  no: number;
  name: string;
  category: string;
  user: {
    name: string;
    initials: string;
    role: string;
  };
  date: string;
  status: ActivityStatus;
  description?: string;
  location?: string;
  deliverable?: string;
  highlights?: string[];
  notes?: string;
}

export interface UpdateItem {
  id: string;
  title: string;
  description: string;
  time: string;
  tag: string;
}

export interface SystemServiceStatus {
  id: string;
  name: string;
  status: 'Operational' | 'Degraded' | 'Maintenance';
  uptime: string;
  latency: string;
}

export interface SummaryMetric {
  label: string;
  value: string;
  sublabel: string;
  progress: number;
}

export interface TeamProgressItem {
  id: string;
  teamNumber: string;
  name: string;
  lead: string;
  membersCount: number;
  members: string[];
  uploadedCount: number;
  completedTasks: number;
  totalTasks: number;
  progress: number;
  status: 'On Track' | 'At Risk' | 'Completed' | 'Belum Ada Info';
  accentColor: 'indigo' | 'sky' | 'emerald' | 'amber' | 'violet';
}
