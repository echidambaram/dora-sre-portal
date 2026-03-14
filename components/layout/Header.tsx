'use client';

import React from 'react';
import { Menu, Moon, Sun, RefreshCw } from 'lucide-react';
import Button from '@/components/ui/Button';

interface HeaderProps {
  title: string;
  onMenuClick: () => void;
  darkMode: boolean;
  onDarkModeToggle: () => void;
  showRefresh?: boolean;
  onRefresh?: () => void;
}

export default function Header({
  title,
  onMenuClick,
  darkMode,
  onDarkModeToggle,
  showRefresh = false,
  onRefresh,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg text-slate-500 hover:text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-semibold text-slate-900 dark:text-white">{title}</h1>
      </div>

      <div className="flex items-center gap-2">
        {showRefresh && onRefresh && (
          <Button variant="secondary" size="sm" onClick={onRefresh}>
            <RefreshCw className="w-4 h-4" />
            <span className="hidden sm:inline">Refresh Metrics</span>
          </Button>
        )}
        <button
          onClick={onDarkModeToggle}
          className="p-2 rounded-lg text-slate-500 hover:text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
          aria-label="Toggle dark mode"
        >
          {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </div>
    </header>
  );
}
