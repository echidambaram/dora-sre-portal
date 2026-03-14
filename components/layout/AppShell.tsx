'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Sidebar from './Sidebar';
import Header from './Header';
import { initializeStore, getDarkMode, setDarkMode } from '@/lib/store';

const pageTitles: Record<string, string> = {
  '/': 'DORA Dashboard',
  '/deployments': 'Deployments',
  '/incidents': 'Incidents',
  '/settings': 'Settings',
};

function getPageTitle(pathname: string): string {
  if (pathname.startsWith('/incidents/') && pathname !== '/incidents') return 'Incident Detail';
  return pageTitles[pathname] || 'DORA SRE Portal';
}

interface AppShellProps {
  children: React.ReactNode;
  onRefresh?: () => void;
}

export default function AppShell({ children, onRefresh }: AppShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkModeState] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    initializeStore();
    const saved = getDarkMode();
    setDarkModeState(saved);
    if (saved) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    setMounted(true);
  }, []);

  function toggleDarkMode() {
    const next = !darkMode;
    setDarkModeState(next);
    setDarkMode(next);
    if (next) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  if (!mounted) {
    return (
      <div className="flex h-screen bg-slate-50 items-center justify-center">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const isDashboard = pathname === '/';

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden">
      <Sidebar mobileOpen={mobileMenuOpen} onMobileClose={() => setMobileMenuOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header
          title={getPageTitle(pathname)}
          onMenuClick={() => setMobileMenuOpen(true)}
          darkMode={darkMode}
          onDarkModeToggle={toggleDarkMode}
          showRefresh={isDashboard}
          onRefresh={onRefresh}
        />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
