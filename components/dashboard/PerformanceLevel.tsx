'use client';

import React from 'react';
import { PerformanceLevel } from '@/types';

interface PerformanceLevelTableProps {
  metric: 'deploymentFrequency' | 'leadTime' | 'changeFailureRate' | 'mttr';
  currentLevel: PerformanceLevel;
}

const levels: { level: PerformanceLevel; color: string; bg: string }[] = [
  { level: 'Elite', color: 'text-green-700 dark:text-green-300', bg: 'bg-green-100 dark:bg-green-900/40' },
  { level: 'High', color: 'text-blue-700 dark:text-blue-300', bg: 'bg-blue-100 dark:bg-blue-900/40' },
  { level: 'Medium', color: 'text-yellow-700 dark:text-yellow-300', bg: 'bg-yellow-100 dark:bg-yellow-900/40' },
  { level: 'Low', color: 'text-red-700 dark:text-red-300', bg: 'bg-red-100 dark:bg-red-900/40' },
];

const criteria: Record<string, Record<PerformanceLevel, string>> = {
  deploymentFrequency: {
    Elite: 'Multiple deploys/day',
    High: 'Daily to weekly',
    Medium: 'Weekly to monthly',
    Low: 'Less than monthly',
  },
  leadTime: {
    Elite: 'Less than 1 hour',
    High: '1 day to 1 week',
    Medium: '1 week to 1 month',
    Low: 'More than 1 month',
  },
  changeFailureRate: {
    Elite: '0% – 5%',
    High: '5% – 10%',
    Medium: '10% – 15%',
    Low: 'Greater than 15%',
  },
  mttr: {
    Elite: 'Less than 1 hour',
    High: 'Less than 1 day',
    Medium: 'Less than 1 week',
    Low: '1 week or more',
  },
};

export default function PerformanceLevelTable({ metric, currentLevel }: PerformanceLevelTableProps) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm">
      <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">Performance Benchmarks</h3>
      <div className="space-y-2">
        {levels.map(({ level, color, bg }) => (
          <div
            key={level}
            className={`flex items-center justify-between px-3 py-2 rounded-lg ${
              currentLevel === level ? `${bg} ring-1 ring-inset ring-current ${color}` : ''
            }`}
          >
            <span className={`text-xs font-semibold ${color}`}>{level}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {criteria[metric][level]}
            </span>
            {currentLevel === level && (
              <span className={`text-xs font-bold ${color}`}>← You</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
