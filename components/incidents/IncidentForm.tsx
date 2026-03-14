'use client';

import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Incident, Team, Service } from '@/types';
import Button from '@/components/ui/Button';

interface IncidentFormProps {
  teams: Team[];
  services: Service[];
  onSubmit: (incident: Incident) => void;
  onCancel: () => void;
  initial?: Partial<Incident>;
}

export default function IncidentForm({ teams, services, onSubmit, onCancel, initial }: IncidentFormProps) {
  const [form, setForm] = useState({
    title: initial?.title || '',
    description: initial?.description || '',
    serviceId: initial?.serviceId || '',
    teamId: initial?.teamId || '',
    severity: initial?.severity || 'P2' as Incident['severity'],
    status: initial?.status || 'open' as Incident['status'],
    startedAt: initial?.startedAt ? new Date(initial.startedAt).toISOString().slice(0, 16) : new Date().toISOString().slice(0, 16),
    resolvedAt: initial?.resolvedAt ? new Date(initial.resolvedAt).toISOString().slice(0, 16) : '',
    rootCause: initial?.rootCause || '',
    actionItems: initial?.actionItems || '',
    createdBy: initial?.createdBy || '',
  });

  const [computedMttr, setComputedMttr] = useState<number | null>(null);

  useEffect(() => {
    if (form.resolvedAt && form.startedAt) {
      const start = new Date(form.startedAt).getTime();
      const end = new Date(form.resolvedAt).getTime();
      if (end > start) {
        const hours = (end - start) / (1000 * 60 * 60);
        setComputedMttr(parseFloat(hours.toFixed(2)));
      } else {
        setComputedMttr(null);
      }
    } else {
      setComputedMttr(null);
    }
  }, [form.startedAt, form.resolvedAt]);

  function handleServiceChange(serviceId: string) {
    const svc = services.find(s => s.id === serviceId);
    setForm(f => ({ ...f, serviceId, teamId: svc?.teamId || f.teamId }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title || !form.serviceId || !form.teamId || !form.createdBy) return;

    const incident: Incident = {
      id: initial?.id || `inc-${uuidv4().slice(0, 8)}`,
      title: form.title,
      description: form.description,
      serviceId: form.serviceId,
      teamId: form.teamId,
      severity: form.severity,
      status: form.status,
      startedAt: new Date(form.startedAt).toISOString(),
      resolvedAt: form.resolvedAt ? new Date(form.resolvedAt).toISOString() : undefined,
      mttrHours: form.status === 'resolved' && computedMttr ? computedMttr : undefined,
      rootCause: form.rootCause || undefined,
      actionItems: form.actionItems || undefined,
      createdBy: form.createdBy,
    };
    onSubmit(incident);
  }

  const filteredServices = form.teamId
    ? services.filter(s => s.teamId === form.teamId)
    : services;

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={form.title}
          onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
          required
          placeholder="Brief description of the incident..."
          className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-400"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Team <span className="text-red-500">*</span>
          </label>
          <select
            value={form.teamId}
            onChange={e => setForm(f => ({ ...f, teamId: e.target.value, serviceId: '' }))}
            required
            className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select team...</option>
            {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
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
            {filteredServices.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Severity <span className="text-red-500">*</span>
          </label>
          <select
            value={form.severity}
            onChange={e => setForm(f => ({ ...f, severity: e.target.value as Incident['severity'] }))}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="P1">P1 — Critical</option>
            <option value="P2">P2 — High</option>
            <option value="P3">P3 — Medium</option>
            <option value="P4">P4 — Low</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Status <span className="text-red-500">*</span>
          </label>
          <select
            value={form.status}
            onChange={e => setForm(f => ({ ...f, status: e.target.value as Incident['status'] }))}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="open">Open</option>
            <option value="investigating">Investigating</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Started At <span className="text-red-500">*</span>
          </label>
          <input
            type="datetime-local"
            value={form.startedAt}
            onChange={e => setForm(f => ({ ...f, startedAt: e.target.value }))}
            required
            className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Resolved At {form.status === 'resolved' && <span className="text-red-500">*</span>}
          </label>
          <input
            type="datetime-local"
            value={form.resolvedAt}
            onChange={e => setForm(f => ({ ...f, resolvedAt: e.target.value }))}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {computedMttr !== null && (
            <p className="text-xs text-green-600 dark:text-green-400 mt-1">
              MTTR: {computedMttr.toFixed(1)} hours (auto-calculated)
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
          Created By <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={form.createdBy}
          onChange={e => setForm(f => ({ ...f, createdBy: e.target.value }))}
          required
          placeholder="e.g. alice@example.com"
          className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-400"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
          Description
        </label>
        <textarea
          value={form.description}
          onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
          rows={3}
          placeholder="Detailed description of the incident, impact, and symptoms..."
          className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-400 resize-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
          Root Cause
        </label>
        <textarea
          value={form.rootCause}
          onChange={e => setForm(f => ({ ...f, rootCause: e.target.value }))}
          rows={2}
          placeholder="Root cause analysis..."
          className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-400 resize-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
          Action Items
        </label>
        <textarea
          value={form.actionItems}
          onChange={e => setForm(f => ({ ...f, actionItems: e.target.value }))}
          rows={2}
          placeholder="Follow-up action items to prevent recurrence..."
          className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-400 resize-none"
        />
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit">{initial ? 'Update Incident' : 'Create Incident'}</Button>
      </div>
    </form>
  );
}
