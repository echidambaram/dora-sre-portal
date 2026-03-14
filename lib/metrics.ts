import { Deployment, Incident, DORAMetrics, PerformanceLevel, TrendDataPoint, TimeRange } from '@/types';

function getDaysFromRange(range: TimeRange): number {
  switch (range) {
    case '7d': return 7;
    case '30d': return 30;
    case '90d': return 90;
  }
}

function filterByDateRange(deployments: Deployment[], days: number): Deployment[] {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);
  return deployments.filter(d => new Date(d.deployedAt) >= cutoff);
}

function filterIncidentsByRange(incidents: Incident[], days: number): Incident[] {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);
  return incidents.filter(i => new Date(i.startedAt) >= cutoff);
}

export function getDeploymentFrequencyLevel(freq: number): PerformanceLevel {
  if (freq >= 1) return 'Elite';       // multiple per day or daily
  if (freq >= 1 / 7) return 'High';   // daily to weekly
  if (freq >= 1 / 30) return 'Medium'; // weekly to monthly
  return 'Low';
}

export function getLeadTimeLevel(hours: number): PerformanceLevel {
  if (hours < 1) return 'Elite';
  if (hours <= 7 * 24) return 'High';   // up to 1 week
  if (hours <= 30 * 24) return 'Medium'; // up to 1 month
  return 'Low';
}

export function getChangeFailureRateLevel(rate: number): PerformanceLevel {
  if (rate <= 5) return 'Elite';
  if (rate <= 10) return 'High';
  if (rate <= 15) return 'Medium';
  return 'Low';
}

export function getMTTRLevel(hours: number): PerformanceLevel {
  if (hours < 1) return 'Elite';
  if (hours < 24) return 'High';
  if (hours < 7 * 24) return 'Medium';
  return 'Low';
}

export function calculateDORAMetrics(
  deployments: Deployment[],
  incidents: Incident[],
  range: TimeRange,
  teamId?: string,
  serviceId?: string
): DORAMetrics {
  const days = getDaysFromRange(range);

  let filteredDeployments = filterByDateRange(deployments, days);
  let filteredIncidents = filterIncidentsByRange(incidents, days);

  if (teamId) {
    filteredDeployments = filteredDeployments.filter(d => d.teamId === teamId);
    filteredIncidents = filteredIncidents.filter(i => i.teamId === teamId);
  }
  if (serviceId) {
    filteredDeployments = filteredDeployments.filter(d => d.serviceId === serviceId);
    filteredIncidents = filteredIncidents.filter(i => i.serviceId === serviceId);
  }

  const prodDeployments = filteredDeployments.filter(d => d.environment === 'prod');

  // Deployment Frequency (prod deploys per day)
  const deploymentFrequency = days > 0 ? prodDeployments.length / days : 0;

  // Lead Time for Changes (avg lead time in hours for prod deployments)
  const leadTime =
    prodDeployments.length > 0
      ? prodDeployments.reduce((sum, d) => sum + d.leadTimeHours, 0) / prodDeployments.length
      : 0;

  // Change Failure Rate
  const failedProd = prodDeployments.filter(d => d.status === 'failed' || d.status === 'rollback').length;
  const changeFailureRate = prodDeployments.length > 0 ? (failedProd / prodDeployments.length) * 100 : 0;

  // MTTR
  const resolvedIncidents = filteredIncidents.filter(i => i.status === 'resolved' && i.mttrHours !== undefined);
  const mttr =
    resolvedIncidents.length > 0
      ? resolvedIncidents.reduce((sum, i) => sum + (i.mttrHours ?? 0), 0) / resolvedIncidents.length
      : 0;

  return {
    deploymentFrequency: parseFloat(deploymentFrequency.toFixed(2)),
    deploymentFrequencyLevel: getDeploymentFrequencyLevel(deploymentFrequency),
    leadTime: parseFloat(leadTime.toFixed(1)),
    leadTimeLevel: getLeadTimeLevel(leadTime),
    changeFailureRate: parseFloat(changeFailureRate.toFixed(1)),
    changeFailureRateLevel: getChangeFailureRateLevel(changeFailureRate),
    mttr: parseFloat(mttr.toFixed(1)),
    mttrLevel: getMTTRLevel(mttr),
  };
}

export function generateTrendData(
  deployments: Deployment[],
  incidents: Incident[],
  range: TimeRange,
  teamId?: string,
  serviceId?: string
): TrendDataPoint[] {
  const days = getDaysFromRange(range);
  const points: TrendDataPoint[] = [];

  // Generate daily data points; for 90d group into weeks
  const bucketSize = range === '90d' ? 7 : 1;
  const bucketCount = Math.ceil(days / bucketSize);

  for (let i = bucketCount - 1; i >= 0; i--) {
    const endOffset = i * bucketSize;
    const startOffset = endOffset + bucketSize;

    const endDate = new Date();
    endDate.setDate(endDate.getDate() - endOffset);
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - startOffset);

    let bucketDeployments = deployments.filter(d => {
      const dt = new Date(d.deployedAt);
      return dt >= startDate && dt <= endDate;
    });
    let bucketIncidents = incidents.filter(i => {
      const dt = new Date(i.startedAt);
      return dt >= startDate && dt <= endDate;
    });

    if (teamId) {
      bucketDeployments = bucketDeployments.filter(d => d.teamId === teamId);
      bucketIncidents = bucketIncidents.filter(inc => inc.teamId === teamId);
    }
    if (serviceId) {
      bucketDeployments = bucketDeployments.filter(d => d.serviceId === serviceId);
      bucketIncidents = bucketIncidents.filter(inc => inc.serviceId === serviceId);
    }

    const prodDeployments = bucketDeployments.filter(d => d.environment === 'prod');

    const deploymentFrequency = prodDeployments.length / bucketSize;
    const leadTime =
      prodDeployments.length > 0
        ? prodDeployments.reduce((sum, d) => sum + d.leadTimeHours, 0) / prodDeployments.length
        : 0;
    const failed = prodDeployments.filter(d => d.status === 'failed' || d.status === 'rollback').length;
    const changeFailureRate = prodDeployments.length > 0 ? (failed / prodDeployments.length) * 100 : 0;

    const resolvedInBucket = bucketIncidents.filter(i => i.status === 'resolved' && i.mttrHours !== undefined);
    const mttr =
      resolvedInBucket.length > 0
        ? resolvedInBucket.reduce((sum, i) => sum + (i.mttrHours ?? 0), 0) / resolvedInBucket.length
        : 0;

    const label =
      range === '90d'
        ? `${startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`
        : endDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    points.push({
      date: label,
      deploymentFrequency: parseFloat(deploymentFrequency.toFixed(2)),
      leadTime: parseFloat(leadTime.toFixed(1)),
      changeFailureRate: parseFloat(changeFailureRate.toFixed(1)),
      mttr: parseFloat(mttr.toFixed(1)),
    });
  }

  return points;
}

export function formatMetricValue(metric: string, value: number): string {
  switch (metric) {
    case 'deploymentFrequency':
      if (value >= 1) return `${value.toFixed(1)}/day`;
      if (value >= 1 / 7) return `${(value * 7).toFixed(1)}/week`;
      return `${(value * 30).toFixed(1)}/month`;
    case 'leadTime':
      if (value < 1) return `${Math.round(value * 60)}m`;
      if (value < 24) return `${value.toFixed(1)}h`;
      return `${(value / 24).toFixed(1)}d`;
    case 'changeFailureRate':
      return `${value.toFixed(1)}%`;
    case 'mttr':
      if (value < 1) return `${Math.round(value * 60)}m`;
      if (value < 24) return `${value.toFixed(1)}h`;
      return `${(value / 24).toFixed(1)}d`;
    default:
      return String(value);
  }
}
