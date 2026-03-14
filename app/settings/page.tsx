'use client';

import React, { useState, useEffect } from 'react';
import { Download, Shield } from 'lucide-react';
import AppShell from '@/components/layout/AppShell';
import TeamsManager from '@/components/settings/TeamsManager';
import ServicesManager from '@/components/settings/ServicesManager';
import Button from '@/components/ui/Button';
import {
  getTeams,
  getServices,
  addTeam,
  updateTeam,
  deleteTeam,
  addService,
  updateService,
  deleteService,
  exportData,
  initializeStore,
} from '@/lib/store';
import { Team, Service } from '@/types';

const ENVIRONMENTS = [
  { name: 'Development', key: 'dev', description: 'Local and feature branch deployments', color: 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300' },
  { name: 'Staging', key: 'staging', description: 'Pre-production validation environment', color: 'bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300' },
  { name: 'Production', key: 'prod', description: 'Live production environment', color: 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300' },
];

export default function SettingsPage() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [exported, setExported] = useState(false);

  function loadData() {
    initializeStore();
    setTeams(getTeams());
    setServices(getServices());
  }

  useEffect(() => {
    loadData();
  }, []);

  function handleAddTeam(team: Team) {
    addTeam(team);
    setTeams(getTeams());
  }

  function handleUpdateTeam(team: Team) {
    updateTeam(team);
    setTeams(getTeams());
  }

  function handleDeleteTeam(id: string) {
    deleteTeam(id);
    setTeams(getTeams());
  }

  function handleAddService(service: Service) {
    addService(service);
    setServices(getServices());
  }

  function handleUpdateService(service: Service) {
    updateService(service);
    setServices(getServices());
  }

  function handleDeleteService(id: string) {
    deleteService(id);
    setServices(getServices());
  }

  function handleExport() {
    const data = exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dora-sre-portal-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setExported(true);
    setTimeout(() => setExported(false), 2000);
  }

  return (
    <AppShell>
      <div className="space-y-8 max-w-5xl mx-auto">
        {/* Data Management */}
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-1">Data Management</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                All data is stored locally in your browser&apos;s localStorage. Export to back it up.
              </p>
            </div>
            <Button variant="secondary" onClick={handleExport}>
              <Download className="w-4 h-4" />
              {exported ? 'Exported!' : 'Export JSON'}
            </Button>
          </div>
        </div>

        {/* Teams */}
        <TeamsManager
          teams={teams}
          onAdd={handleAddTeam}
          onUpdate={handleUpdateTeam}
          onDelete={handleDeleteTeam}
        />

        {/* Services */}
        <ServicesManager
          services={services}
          teams={teams}
          onAdd={handleAddService}
          onUpdate={handleUpdateService}
          onDelete={handleDeleteService}
        />

        {/* Environments (static) */}
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
          <div className="flex items-center gap-2 px-6 py-4 border-b border-slate-200 dark:border-slate-700">
            <Shield className="w-5 h-5 text-green-600" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">Environments</h2>
            <span className="text-xs text-slate-400 dark:text-slate-500 ml-1">(static)</span>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-700">
            {ENVIRONMENTS.map(env => (
              <div key={env.key} className="px-6 py-4 flex items-center gap-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${env.color}`}>
                  {env.key}
                </span>
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">{env.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{env.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* About */}
        <div className="bg-gradient-to-br from-blue-50 to-slate-50 dark:from-blue-950/30 dark:to-slate-900 rounded-xl border border-blue-200 dark:border-blue-900 p-6">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-2">About DORA SRE Portal</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            This portal tracks the four DORA (DevOps Research and Assessment) metrics that correlate with high-performing software delivery:
          </p>
          <ul className="mt-3 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
            <li><span className="font-medium text-green-600 dark:text-green-400">Deployment Frequency</span> — How often code is deployed to production</li>
            <li><span className="font-medium text-purple-600 dark:text-purple-400">Lead Time for Changes</span> — Time from commit to running in production</li>
            <li><span className="font-medium text-red-600 dark:text-red-400">Change Failure Rate</span> — Percentage of deployments causing incidents</li>
            <li><span className="font-medium text-yellow-600 dark:text-yellow-400">Mean Time to Recovery</span> — Time to restore service after a failure</li>
          </ul>
          <p className="mt-3 text-xs text-slate-400 dark:text-slate-500">
            All data is stored in localStorage — no backend required. Version 1.0.0
          </p>
        </div>
      </div>
    </AppShell>
  );
}
