'use client';

import React from 'react';
import { PerformanceLevel } from '@/types';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'elite' | 'high' | 'medium' | 'low' | 'success' | 'failed' | 'rollback' | 'open' | 'investigating' | 'resolved' | 'p1' | 'p2' | 'p3' | 'p4' | 'default' | 'dev' | 'staging' | 'prod';
  className?: string;
}

const variantClasses: Record<string, string> = {
  elite: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  high: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  low: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  success: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  failed: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  rollback: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  open: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  investigating: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  resolved: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  p1: 'bg-red-600 text-white',
  p2: 'bg-orange-500 text-white',
  p3: 'bg-yellow-500 text-white',
  p4: 'bg-blue-500 text-white',
  dev: 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-200',
  staging: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  prod: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  default: 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-200',
};

export default function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const classes = variantClasses[variant] || variantClasses.default;
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${classes} ${className}`}>
      {children}
    </span>
  );
}

export function PerformanceBadge({ level }: { level: PerformanceLevel }) {
  const variantMap: Record<PerformanceLevel, 'elite' | 'high' | 'medium' | 'low'> = {
    Elite: 'elite',
    High: 'high',
    Medium: 'medium',
    Low: 'low',
  };
  return <Badge variant={variantMap[level]}>{level}</Badge>;
}
