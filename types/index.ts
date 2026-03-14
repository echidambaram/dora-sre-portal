export interface Team {
  id: string;
  name: string;
  description: string;
  createdAt: string;
}

export interface Service {
  id: string;
  name: string;
  teamId: string;
  repoUrl: string;
  createdAt: string;
}

export interface Deployment {
  id: string;
  serviceId: string;
  teamId: string;
  environment: 'dev' | 'staging' | 'prod';
  status: 'success' | 'failed' | 'rollback';
  commitSha: string;
  leadTimeHours: number;
  deployedBy: string;
  deployedAt: string;
  notes: string;
}

export interface Incident {
  id: string;
  title: string;
  description: string;
  serviceId: string;
  teamId: string;
  severity: 'P1' | 'P2' | 'P3' | 'P4';
  status: 'open' | 'investigating' | 'resolved';
  startedAt: string;
  resolvedAt?: string;
  mttrHours?: number;
  rootCause?: string;
  actionItems?: string;
  createdBy: string;
}

export type PerformanceLevel = 'Elite' | 'High' | 'Medium' | 'Low';

export interface DORAMetrics {
  deploymentFrequency: number;
  deploymentFrequencyLevel: PerformanceLevel;
  leadTime: number;
  leadTimeLevel: PerformanceLevel;
  changeFailureRate: number;
  changeFailureRateLevel: PerformanceLevel;
  mttr: number;
  mttrLevel: PerformanceLevel;
}

export interface TrendDataPoint {
  date: string;
  deploymentFrequency: number;
  leadTime: number;
  changeFailureRate: number;
  mttr: number;
}

export type TimeRange = '7d' | '30d' | '90d';
