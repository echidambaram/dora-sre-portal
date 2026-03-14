'use client';

import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Deployment, Team, Service } from '@/types';
import Button from '@/components/ui/Button';

interface DeploymentFormProps {
  teams: Team[];
  services: Service[];
  onSubmit: (deployment: Deployment) => void;
  onCancel: () => void;
}

export default function DeploymentForm({ teams, services, onSubmit, onCancel }: DeploymentFormProps) {
  const [form, setForm] = useState({
    serviceId: '',
    teamId: '',
    environment: 'prod' as Deployment['environment'],
    status: 'success' as Deployment['status'],
    commitSha: '',
    leadTimeHours: '',
    deployedBy: '',
    deployedAt: new Date().toISOString().slice(0, 16),
    notes: '',
  });

  const filteredServices = form.teamId
    ? services.filter(s => s.teamId === form.teamId)
    : services;

  function handleTeamChange(teamId: string) {
    setForm(f => ({ ...f, teamId, serviceId: '' }));
  }

  function handleServiceChange(serviceId: string) {
    const svc = services.find(s => s.id === serviceId);
    setForm(f => ({ ...f, serviceId, teamId: svc?.teamId || f.teamId }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.serviceId || !form.teamId || !form.commitSha || !form.deployedBy || !form.leadTimeHours) return;

    const deployment: Deployment = {
      id: `deploy-${uuidv4().slice(0, 8)}`,
      serviceId: form.serviceId,
      teamId: form.teamId,
      environment: form.environment,
      status: form.status,
      commitSha: form.commitSha,
      leadTimeHours: parseFloat(form.leadTimeHours),
      deployedBy: form.deployedBy,
      deployedAt: new Date(form.deployedAt).toISOString(),
      notes: form.notes,
    };
    onSubmit(deployment);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Team <span className="text-red-500">*</span>
          </label>
          <select
            value={form.teamId}
            onChange={e => handleTeamChange(e.target.value)}
            required
            className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select team...</option>
            {teams.map(t => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Service <span className="text-red-500">*</span>
          </label>
          <select
            value={form.serviceId}
            onChange={e => handleServiceChange(e.target.value)}
            required
            className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select service...</option>
            {filteredServices.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Environment <span className="text-red-500">*</span>
          </label>
          <select
            value={form.environment}
            onChange={e => setForm(f => ({ ...f, environment: e.target.value as Deployment['environment'] }))}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="dev">Development</option>
            <option value="staging">Staging</option>
            <option value="prod">Production</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Status <span className="text-red-500">*</span>
          </label>
          <select
            value={form.status}
            onChange={e => setForm(f => ({ ...f, status: e.target.value as Deployment['status'] }))}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="success">Success</option>
            <option value="failed">Failed</option>
            <option value="rollback">Rollback</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Commit SHA <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={form.commitSha}
            onChange={e => setForm(f => ({ ...f, commitSha: e.target.value }))}
            required
            placeholder="e.g. a1b2c3d4"
            className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Lead Time (hours) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            value={form.leadTimeHours}
            onChange={e => setForm(f => ({ ...f, leadTimeHours: e.target.value }))}
            required
            min="0"
            step="0.1"
            placeholder="e.g. 4.5"
            className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Deployed By <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={form.deployedBy}
            onChange={e => setForm(f => ({ ...f, deployedBy: e.target.value }))}
            required
            placeholder="e.g. alice@example.com"
            className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Deploy Time <span className="text-red-500">*</span>
          </label>
          <input
            type="datetime-local"
            value={form.deployedAt}
            onChange={e => setForm(f => ({ ...f, deployedAt: e.target.value }))}
            required
            className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
          Notes
        </label>
        <textarea
          value={form.notes}
          onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
          rows={3}
          placeholder="Any additional notes about this deployment..."
          className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-400 resize-none"
        />
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Create Deployment</Button>
      </div>
    </form>
  );
}
