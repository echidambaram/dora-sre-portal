'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Rocket, Clock, AlertTriangle, Timer } from 'lucide-react';
import AppShell from '@/components/layout/AppShell';
import MetricCard from '@/components/dashboard/MetricCard';
import DORACharts from '@/components/dashboard/DORACharts';
import PerformanceLevelTable from '@/components/dashboard/PerformanceLevel';
import { getDeployments, getIncidents, getTeams, getServices, initializeStore } from '@/lib/store';
import { calculateDORAMetrics, generateTrendData, formatMetricValue } from '@/lib/metrics';
import { DORAMetrics, TrendDataPoint, TimeRange, Team, Service } from '@/types';

export default function DashboardPage() {
  const [metrics, setMetrics] = useState<DORAMetrics | null>(null);
  const [trendData, setTrendData] = useState<TrendDataPoint[]>([]);
  const [timeRange, setTimeRange] = useState<TimeRange>('30d');
  const [teamFilter, setTeamFilter] = useState('');
  const [serviceFilter, setServiceFilter] = useState('');
  const [teams, setTeams] = useState<Team[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);

  const loadData = useCallback(() => {
    initializeStore();
    const deployments = getDeployments();
    const incidents = getIncidents();
    const allTeams = getTeams();
    const allServices = getServices();

    setTeams(allTeams);
    setServices(allServices);

    const m = calculateDORAMetrics(deployments, incidents, timeRange, teamFilter || undefined, serviceFilter || undefined);
    const trend = generateTrendData(deployments, incidents, timeRange, teamFilter || undefined, serviceFilter || undefined);

    setMetrics(m);
    setTrendData(trend);
  }, [timeRange, teamFilter, serviceFilter, refreshKey]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    loadData();
  }, [loadData]);

  function handleRefresh() {
    setRefreshKey(k => k + 1);
  }

  const filteredServices = teamFilter
    ? services.filter(s => s.teamId === teamFilter)
    : services;

  return (
    <AppShell onRefresh={handleRefresh}>
      <div className="space-y-6 max-w-7xl mx-auto">
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden shadow-sm">
            {(['7d', '30d', '90d'] as TimeRange[]).map(r => (
              <button
                key={r}
                onClick={() => setTimeRange(r)}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  timeRange === r
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <select
            value={teamFilter}
            onChange={e => { setTeamFilter(e.target.value); setServiceFilter(''); }}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Teams</option>
            {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>

          <select
            value={serviceFilter}
            onChange={e => setServiceFilter(e.target.value)}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Services</option>
            {filteredServices.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>

          {(teamFilter || serviceFilter) && (
            <button
              onClick={() => { setTeamFilter(''); setServiceFilter(''); }}
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Metric Cards */}
        {metrics && (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            <MetricCard
              title="Deployment Frequency"
              value={formatMetricValue('deploymentFrequency', metrics.deploymentFrequency)}
              level={metrics.deploymentFrequencyLevel}
              description={`Production deploys per day over ${timeRange}`}
              icon={<Rocket className="w-6 h-6" />}
              trendPositive={true}
            />
            <MetricCard
              title="Lead Time for Changes"
              value={formatMetricValue('leadTime', metrics.leadTime)}
              level={metrics.leadTimeLevel}
              description="Avg time from commit to production"
              icon={<Clock className="w-6 h-6" />}
              trendPositive={false}
            />
            <MetricCard
              title="Change Failure Rate"
              value={formatMetricValue('changeFailureRate', metrics.changeFailureRate)}
              level={metrics.changeFailureRateLevel}
              description="% of production deployments causing failures"
              icon={<AlertTriangle className="w-6 h-6" />}
              trendPositive={false}
            />
            <MetricCard
              title="Mean Time to Recovery"
              value={formatMetricValue('mttr', metrics.mttr)}
              level={metrics.mttrLevel}
              description="Avg time to resolve production incidents"
              icon={<Timer className="w-6 h-6" />}
              trendPositive={false}
            />
          </div>
        )}

        {/* Performance Benchmarks */}
        {metrics && (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <PerformanceLevelTable metric="deploymentFrequency" currentLevel={metrics.deploymentFrequencyLevel} />
            <PerformanceLevelTable metric="leadTime" currentLevel={metrics.leadTimeLevel} />
            <PerformanceLevelTable metric="changeFailureRate" currentLevel={metrics.changeFailureRateLevel} />
            <PerformanceLevelTable metric="mttr" currentLevel={metrics.mttrLevel} />
          </div>
        )}

        {/* Charts */}
        {trendData.length > 0 && (
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-4">
              Trends — Last {timeRange}
            </h2>
            <DORACharts data={trendData} />
          </div>
        )}
      </div>
    </AppShell>
  );
}
