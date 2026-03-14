'use client';

import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Plus, Pencil, Trash2, Check, X, Server, ExternalLink } from 'lucide-react';
import { Service, Team } from '@/types';
import Button from '@/components/ui/Button';

interface ServicesManagerProps {
  services: Service[];
  teams: Team[];
  onAdd: (service: Service) => void;
  onUpdate: (service: Service) => void;
  onDelete: (id: string) => void;
}

export default function ServicesManager({ services, teams, onAdd, onUpdate, onDelete }: ServicesManagerProps) {
  const [showAdd, setShowAdd] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', teamId: '', repoUrl: '' });
  const [editForm, setEditForm] = useState({ name: '', teamId: '', repoUrl: '' });

  const teamMap = Object.fromEntries(teams.map(t => [t.id, t.name]));

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.teamId) return;
    onAdd({
      id: `svc-${uuidv4().slice(0, 8)}`,
      name: form.name,
      teamId: form.teamId,
      repoUrl: form.repoUrl,
      createdAt: new Date().toISOString(),
    });
    setForm({ name: '', teamId: '', repoUrl: '' });
    setShowAdd(false);
  }

  function startEdit(svc: Service) {
    setEditId(svc.id);
    setEditForm({ name: svc.name, teamId: svc.teamId, repoUrl: svc.repoUrl });
  }

  function handleUpdate(svc: Service) {
    onUpdate({ ...svc, name: editForm.name, teamId: editForm.teamId, repoUrl: editForm.repoUrl });
    setEditId(null);
  }

  function handleDelete(id: string) {
    if (deleteConfirm === id) {
      onDelete(id);
      setDeleteConfirm(null);
    } else {
      setDeleteConfirm(id);
      setTimeout(() => setDeleteConfirm(null), 3000);
    }
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-2">
          <Server className="w-5 h-5 text-purple-600" />
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">Services</h2>
          <span className="ml-1 text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-full">
            {services.length}
          </span>
        </div>
        <Button size="sm" onClick={() => setShowAdd(!showAdd)}>
          <Plus className="w-4 h-4" />
          Add Service
        </Button>
      </div>

      {/* Add form */}
      {showAdd && (
        <form onSubmit={handleAdd} className="px-6 py-4 bg-slate-50 dark:bg-slate-900/40 border-b border-slate-200 dark:border-slate-700">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              placeholder="Service name *"
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              required
              className="rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-400"
            />
            <select
              value={form.teamId}
              onChange={e => setForm(f => ({ ...f, teamId: e.target.value }))}
              required
              className="rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select team *</option>
              {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
            <input
              type="url"
              placeholder="Repository URL"
              value={form.repoUrl}
              onChange={e => setForm(f => ({ ...f, repoUrl: e.target.value }))}
              className="rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-400"
            />
          </div>
          <div className="flex justify-end gap-2 mt-3">
            <Button type="button" variant="ghost" size="sm" onClick={() => setShowAdd(false)}>Cancel</Button>
            <Button type="submit" size="sm">Save Service</Button>
          </div>
        </form>
      )}

      {/* Services list */}
      <div className="divide-y divide-slate-100 dark:divide-slate-700">
        {services.length === 0 ? (
          <div className="px-6 py-10 text-center text-slate-400 dark:text-slate-500">
            No services yet. Add your first service.
          </div>
        ) : (
          services.map(svc => (
            <div key={svc.id} className="px-6 py-4">
              {editId === svc.id ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={e => setEditForm(f => ({ ...f, name: e.target.value }))}
                    className="rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <select
                    value={editForm.teamId}
                    onChange={e => setEditForm(f => ({ ...f, teamId: e.target.value }))}
                    className="rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                  </select>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={editForm.repoUrl}
                      onChange={e => setEditForm(f => ({ ...f, repoUrl: e.target.value }))}
                      className="flex-1 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      onClick={() => handleUpdate(svc)}
                      className="p-2 rounded-lg bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900/40 dark:text-green-400"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setEditId(null)}
                      className="p-2 rounded-lg bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-400"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{svc.name}</p>
                    <div className="flex items-center gap-3 mt-0.5">
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {teamMap[svc.teamId] || svc.teamId}
                      </span>
                      {svc.repoUrl && (
                        <a
                          href={svc.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-blue-500 hover:text-blue-600 flex items-center gap-1"
                        >
                          Repo <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                      Created {new Date(svc.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button
                      onClick={() => startEdit(svc)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(svc.id)}
                      className={`p-1.5 rounded-lg transition-colors ${
                        deleteConfirm === svc.id
                          ? 'bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400'
                          : 'text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20'
                      }`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
