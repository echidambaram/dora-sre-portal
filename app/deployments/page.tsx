'use client';

import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import AppShell from '@/components/layout/AppShell';
import DeploymentTable from '@/components/deployments/DeploymentTable';
import DeploymentForm from '@/components/deployments/DeploymentForm';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import {
  getDeployments,
  getTeams,
  getServices,
  addDeployment,
  deleteDeployment,
  initializeStore,
} from '@/lib/store';
import { Deployment, Team, Service } from '@/types';

export default function DeploymentsPage() {
  const [deployments, setDeployments] = useState<Deployment[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [showForm, setShowForm] = useState(false);

  function loadData() {
    initializeStore();
    setDeployments(getDeployments());
    setTeams(getTeams());
    setServices(getServices());
  }

  useEffect(() => {
    loadData();
  }, []);

  function handleAdd(deployment: Deployment) {
    addDeployment(deployment);
    setDeployments(getDeployments());
    setShowForm(false);
  }

  function handleDelete(id: string) {
    deleteDeployment(id);
    setDeployments(getDeployments());
  }

  return (
    <AppShell>
      <div className="space-y-6 max-w-7xl mx-auto">
        {/* Header bar */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {deployments.length} total deployments tracked
            </p>
          </div>
          <Button onClick={() => setShowForm(true)}>
            <Plus className="w-4 h-4" />
            New Deployment
          </Button>
        </div>

        {/* Stats summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            {
              label: 'Total',
              value: deployments.length,
              color: 'text-slate-700 dark:text-slate-200',
              bg: 'bg-slate-100 dark:bg-slate-700',
            },
            {
              label: 'Successful',
              value: deployments.filter(d => d.status === 'success').length,
              color: 'text-green-700 dark:text-green-300',
              bg: 'bg-green-50 dark:bg-green-900/30',
            },
            {
              label: 'Failed',
              value: deployments.filter(d => d.status === 'failed').length,
              color: 'text-red-700 dark:text-red-300',
              bg: 'bg-red-50 dark:bg-red-900/30',
            },
            {
              label: 'Rollbacks',
              value: deployments.filter(d => d.status === 'rollback').length,
              color: 'text-orange-700 dark:text-orange-300',
              bg: 'bg-orange-50 dark:bg-orange-900/30',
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
        <DeploymentTable
          deployments={deployments}
          teams={teams}
          services={services}
          onDelete={handleDelete}
        />
      </div>

      {/* New Deployment Modal */}
      <Modal
        isOpen={showForm}
        onClose={() => setShowForm(false)}
        title="New Deployment"
        size="lg"
      >
        <DeploymentForm
          teams={teams}
          services={services}
          onSubmit={handleAdd}
          onCancel={() => setShowForm(false)}
        />
      </Modal>
    </AppShell>
  );
}
