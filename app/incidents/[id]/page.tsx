'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import AppShell from '@/components/layout/AppShell';
import IncidentDetail from '@/components/incidents/IncidentDetail';
import { getIncidentById, getTeams, getServices, updateIncident, initializeStore } from '@/lib/store';
import { Incident, Team, Service } from '@/types';
import Link from 'next/link';

export default function IncidentDetailPage() {
  const params = useParams();
  const id = params?.id as string;

  const [incident, setIncident] = useState<Incident | null>(null);
  const [teams, setTeams] = useState<Team[]>([]);
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    initializeStore();
    const found = getIncidentById(id);
    setIncident(found || null);
    setTeams(getTeams());
    setServices(getServices());
  }, [id]);

  function handleUpdate(updated: Incident) {
    updateIncident(updated);
    setIncident(updated);
  }

  if (!incident) {
    return (
      <AppShell>
        <div className="max-w-4xl mx-auto text-center py-20">
          <p className="text-slate-500 dark:text-slate-400 text-lg">Incident not found.</p>
          <Link
            href="/incidents"
            className="mt-4 inline-block text-blue-600 dark:text-blue-400 hover:underline text-sm"
          >
            Back to Incidents
          </Link>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <IncidentDetail
        incident={incident}
        teams={teams}
        services={services}
        onUpdate={handleUpdate}
      />
    </AppShell>
  );
}
