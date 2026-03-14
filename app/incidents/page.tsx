'use client';

import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import AppShell from '@/components/layout/AppShell';
import IncidentTable from '@/components/incidents/IncidentTable';
import IncidentForm from '@/components/incidents/IncidentForm';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import {
  getIncidents,
  getTeams,
  getServices,
  addIncident,
  deleteIncident,
  initializeStore,
} from '@/lib/store';
import { Incident, Team, Service } from '@/types';

export default function IncidentsPage() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [showForm, setShowForm] = useState(false);

  function loadData() {
    initializeStore();
    setIncidents(getIncidents());
    setTeams(getTeams());
    setServices(getServices());
  }

  useEffect(() => {
    loadData();
  }, []);

  function handleAdd(incident: Incident) {
    addIncident(incident);
    setIncidents(getIncidents());
    setShowForm(false);
  }

  function handleDelete(id: string) {
    deleteIncident(id);
    setIncidents(getIncidents());
  }

  const open = incidents.filter(i => i.status === 'open').length;
  const investigating = incidents.filter(i => i.status === 'investigating').length;
  const resolved = incidents.filter(i => i.status === 'resolved').length;
  const p1 = incidents.filter(i => i.severity === 'P1').length;

  return (
    <AppShell>
      <div className="space-y-6 max-w-7xl mx-auto">
        {/* Header bar */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {incidents.length} total incidents tracked
            </p>
          </div>
          <Button onClick={() => setShowForm(true)}>
            <Plus className="w-4 h-4" />
            New Incident
          </Button>
        </div>

        {/* Stats summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            {
              label: 'Open',
              value: open,
              color: 'text-red-700 dark:text-red-300',
              bg: 'bg-red-50 dark:bg-red-900/30',
            },
            {
              label: 'Investigating',
              value: investigating,
              color: 'text-yellow-700 dark:text-yellow-300',
              bg: 'bg-yellow-50 dark:bg-yellow-900/30',
            },
            {
              label: 'Resolved',
              value: resolved,
              color: 'text-green-700 dark:text-green-300',
              bg: 'bg-green-50 dark:bg-green-900/30',
            },
            {
              label: 'P1 Critical',
              value: p1,
              color: 'text-slate-700 dark:text-slate-200',
              bg: 'bg-slate-100 dark:bg-slate-700',
            },
          ].map(stat => (
            <div
              key={stat.label}
              className={`${stat.bg} rounded-xl p-4 flex flex-col`}
            >
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{stat.label}</span>
              <span className={`text-2xl font-bold mt-1 ${stat.color}`}>{stat.value}</span>
            </div>
          ))}
        </div>

        {/* Table */}
        <IncidentTable
          incidents={incidents}
          teams={teams}
          services={services}
          onDelete={handleDelete}
        />
      </div>

      {/* New Incident Modal */}
      <Modal
        isOpen={showForm}
        onClose={() => setShowForm(false)}
        title="New Incident"
        size="xl"
      >
        <IncidentForm
          teams={teams}
          services={services}
          onSubmit={handleAdd}
          onCancel={() => setShowForm(false)}
        />
      </Modal>
    </AppShell>
  );
}
