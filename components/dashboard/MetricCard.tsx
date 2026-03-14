'use client';

import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { PerformanceBadge } from '@/components/ui/Badge';
import { PerformanceLevel } from '@/types';

interface MetricCardProps {
  title: string;
  value: string;
  level: PerformanceLevel;
  trend?: 'up' | 'down' | 'neutral';
  trendLabel?: string;
  description?: string;
  icon: React.ReactNode;
  trendPositive?: boolean; // true = up is good, false = down is good
}

const levelBorderColors: Record<PerformanceLevel, string> = {
  Elite: 'border-l-green-500',
  High: 'border-l-blue-500',
  Medium: 'border-l-yellow-500',
  Low: 'border-l-red-500',
};

const levelBgColors: Record<PerformanceLevel, string> = {
  Elite: 'bg-green-50 dark:bg-green-950/30',
  High: 'bg-blue-50 dark:bg-blue-950/30',
  Medium: 'bg-yellow-50 dark:bg-yellow-950/30',
  Low: 'bg-red-50 dark:bg-red-950/30',
};

const levelIconColors: Record<PerformanceLevel, string> = {
  Elite: 'text-green-600 dark:text-green-400',
  High: 'text-blue-600 dark:text-blue-400',
  Medium: 'text-yellow-600 dark:text-yellow-400',
  Low: 'text-red-600 dark:text-red-400',
};

export default function MetricCard({
  title,
  value,
  level,
  trend = 'neutral',
  trendLabel,
  description,
  icon,
  trendPositive = true,
}: MetricCardProps) {
  const isPositiveTrend =
    (trendPositive && trend === 'up') || (!trendPositive && trend === 'down');
  const isNegativeTrend =
    (trendPositive && trend === 'down') || (!trendPositive && trend === 'up');

  return (
    <div
      className={`bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 border-l-4 ${levelBorderColors[level]} p-6 shadow-sm hover:shadow-md transition-shadow`}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
          <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{value}</p>
        </div>
        <div
          className={`p-3 rounded-xl ${levelBgColors[level]} ${levelIconColors[level]}`}
        >
          {icon}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <PerformanceBadge level={level} />
        {trend !== 'neutral' && (
          <div
            className={`flex items-center gap-1 text-sm font-medium ${
              isPositiveTrend
                ? 'text-green-600 dark:text-green-400'
                : isNegativeTrend
                ? 'text-red-600 dark:text-red-400'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {trend === 'up' ? (
              <TrendingUp className="w-4 h-4" />
            ) : trend === 'down' ? (
              <TrendingDown className="w-4 h-4" />
            ) : (
              <Minus className="w-4 h-4" />
            )}
            {trendLabel && <span>{trendLabel}</span>}
          </div>
        )}
      </div>

      {description && (
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">{description}</p>
      )}
    </div>
  );
}
