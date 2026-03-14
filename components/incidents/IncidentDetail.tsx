'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Clock, AlertTriangle, User, Calendar, CheckCircle, FileText, Wrench } from 'lucide-react';
import { Incident, Team, Service } from '@/types';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

interface IncidentDetailProps {
  incident: Incident;
  teams: Team[];
  services: Service[];
  onUpdate: (incident: Incident) => void;
}

const severityLabels: Record<string, string> = {
  P1: 'P1 — Critical',
  P2: 'P2 — High',
  P3: 'P3 — Medium',
  P4: 'P4 — Low',
};

export default function IncidentDetail({ incident, teams, services }: IncidentDetailProps) {
  const team = teams.find(t => t.id === incident.teamId);
  const service = services.find(s => s.id === incident.serviceId);

  const duration = incident.resolvedAt
    ? (() => {
        const ms = new Date(incident.resolvedAt).getTime() - new Date(incident.startedAt).getTime();
        const h = ms / (1000 * 60 * 60);
        return h < 24 ? `${h.toFixed(1)}h` : `${(h / 24).toFixed(1)}d`;
      })()
    : null;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Back */}
      <Link
        href="/incidents"
        className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Incidents
      </Link>

      {/* Header */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="font-mono text-xs text-slate-400">{incident.id}</span>
              <Badge variant={incident.severity.toLowerCase() as 'p1' | 'p2' | 'p3' | 'p4'}>
                {severityLabels[incident.severity]}
              </Badge>
              <Badge variant={incident.status}>{incident.status}</Badge>
            </div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">{incident.title}</h1>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700">
              <AlertTriangle className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Service</p>
              <p className="text-sm font-medium text-slate-900 dark:text-white">{service?.name || incident.serviceId}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700">
              <User className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Team</p>
              <p className="text-sm font-medium text-slate-900 dark:text-white">{team?.name || incident.teamId}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700">
              <Calendar className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Started</p>
              <p className="text-sm font-medium text-slate-900 dark:text-white">
                {new Date(incident.startedAt).toLocaleString()}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700">
              <Clock className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            </div>
            <div>
              <p className="text-xs text-slate-400">MTTR</p>
              <p className="text-sm font-medium text-slate-900 dark:text-white">
                {incident.mttrHours ? `${incident.mttrHours.toFixed(1)}h` : duration || 'Ongoing'}
              </p>
            </div>
          </div>
        </div>

        {incident.resolvedAt && (
          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-green-500" />
            <span className="text-sm text-slate-600 dark:text-slate-300">
              Resolved at {new Date(incident.resolvedAt).toLocaleString()}
            </span>
          </div>
        )}
      </div>

      {/* Description */}
      {incident.description && (
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <FileText className="w-4 h-4 text-slate-500" />
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Description</h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed">
            {incident.description}
          </p>
        </div>
      )}

      {/* Root Cause */}
      {incident.rootCause && (
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-4 h-4 text-orange-500" />
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Root Cause Analysis</h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed">
            {incident.rootCause}
          </p>
        </div>
      )}

      {/* Action Items */}
      {incident.actionItems && (
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <Wrench className="w-4 h-4 text-blue-500" />
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Action Items</h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed">
            {incident.actionItems}
          </p>
        </div>
      )}

      {/* Meta */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Metadata</h2>
        <dl className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-xs text-slate-400 uppercase tracking-wider">Created By</dt>
            <dd className="mt-1 text-slate-700 dark:text-slate-300">{incident.createdBy}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400 uppercase tracking-wider">Incident ID</dt>
            <dd className="mt-1 font-mono text-slate-700 dark:text-slate-300">{incident.id}</dd>
          </div>
        </dl>
      </div>

      <div className="pb-6">
        <Link href="/incidents">
          <Button variant="secondary">
            <ArrowLeft className="w-4 h-4" />
            Back to Incidents
          </Button>
        </Link>
      </div>
    </div>
  );
}
