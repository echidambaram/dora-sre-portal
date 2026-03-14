import { Team, Service, Deployment, Incident } from '@/types';
import { seedTeams, seedServices, seedDeployments, seedIncidents } from './seed';

const KEYS = {
  teams: 'dora_teams',
  services: 'dora_services',
  deployments: 'dora_deployments',
  incidents: 'dora_incidents',
  seeded: 'dora_seeded',
  darkMode: 'dora_dark_mode',
};

function getItem<T>(key: string): T[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

function setItem<T>(key: string, data: T[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(data));
}

export function initializeStore(): void {
  if (typeof window === 'undefined') return;
  const seeded = localStorage.getItem(KEYS.seeded);
  if (!seeded) {
    setItem(KEYS.teams, seedTeams);
    setItem(KEYS.services, seedServices);
    setItem(KEYS.deployments, seedDeployments);
    setItem(KEYS.incidents, seedIncidents);
    localStorage.setItem(KEYS.seeded, 'true');
  }
}

// Teams
export function getTeams(): Team[] {
  return getItem<Team>(KEYS.teams);
}

export function saveTeams(teams: Team[]): void {
  setItem(KEYS.teams, teams);
}

export function addTeam(team: Team): void {
  const teams = getTeams();
  teams.push(team);
  saveTeams(teams);
}

export function updateTeam(updated: Team): void {
  const teams = getTeams().map(t => (t.id === updated.id ? updated : t));
  saveTeams(teams);
}

export function deleteTeam(id: string): void {
  saveTeams(getTeams().filter(t => t.id !== id));
}

// Services
export function getServices(): Service[] {
  return getItem<Service>(KEYS.services);
}

export function saveServices(services: Service[]): void {
  setItem(KEYS.services, services);
}

export function addService(service: Service): void {
  const services = getServices();
  services.push(service);
  saveServices(services);
}

export function updateService(updated: Service): void {
  const services = getServices().map(s => (s.id === updated.id ? updated : s));
  saveServices(services);
}

export function deleteService(id: string): void {
  saveServices(getServices().filter(s => s.id !== id));
}

// Deployments
export function getDeployments(): Deployment[] {
  return getItem<Deployment>(KEYS.deployments);
}

export function saveDeployments(deployments: Deployment[]): void {
  setItem(KEYS.deployments, deployments);
}

export function addDeployment(deployment: Deployment): void {
  const deployments = getDeployments();
  deployments.unshift(deployment);
  saveDeployments(deployments);
}

export function deleteDeployment(id: string): void {
  saveDeployments(getDeployments().filter(d => d.id !== id));
}

// Incidents
export function getIncidents(): Incident[] {
  return getItem<Incident>(KEYS.incidents);
}

export function saveIncidents(incidents: Incident[]): void {
  setItem(KEYS.incidents, incidents);
}

export function addIncident(incident: Incident): void {
  const incidents = getIncidents();
  incidents.unshift(incident);
  saveIncidents(incidents);
}

export function updateIncident(updated: Incident): void {
  const incidents = getIncidents().map(i => (i.id === updated.id ? updated : i));
  saveIncidents(incidents);
}

export function deleteIncident(id: string): void {
  saveIncidents(getIncidents().filter(i => i.id !== id));
}

export function getIncidentById(id: string): Incident | undefined {
  return getIncidents().find(i => i.id === id);
}

// Dark mode
export function getDarkMode(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem(KEYS.darkMode) === 'true';
}

export function setDarkMode(val: boolean): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEYS.darkMode, String(val));
}

// Export all data
export function exportData(): string {
  return JSON.stringify(
    {
      teams: getTeams(),
      services: getServices(),
      deployments: getDeployments(),
      incidents: getIncidents(),
      exportedAt: new Date().toISOString(),
    },
    null,
    2
  );
}
