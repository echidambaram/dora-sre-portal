# DORA SRE Portal

A production-quality Site Reliability Engineering portal for tracking DORA (DevOps Research and Assessment) metrics.

## Features

- **DORA Dashboard** — Visualize all four key DORA metrics with performance level badges, trend charts, and time-range filters
- **Deployment Tracker** — Log and manage deployments across services and environments with full CRUD
- **Incident Management** — Track incidents with severity, MTTR auto-calculation, and detailed incident view
- **Settings** — Manage teams and services; export all data as JSON
- **Dark Mode** — Full dark mode support via Tailwind CSS
- **Responsive** — Sidebar collapses to hamburger menu on mobile
- **No Backend** — All data persisted in `localStorage`; seed data pre-populated on first load

## Tech Stack

| Tool | Purpose |
|------|---------|
| Next.js 14 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Recharts | Charts |
| Lucide React | Icons |
| localStorage | Data persistence |

## DORA Metrics Tracked

| Metric | Elite | High | Medium | Low |
|--------|-------|------|--------|-----|
| Deployment Frequency | Multiple/day | Daily–weekly | Weekly–monthly | < Monthly |
| Lead Time for Changes | < 1 hour | 1 day – 1 week | 1 week – 1 month | > 1 month |
| Change Failure Rate | 0–5% | 5–10% | 10–15% | > 15% |
| MTTR | < 1 hour | < 1 day | < 1 week | ≥ 1 week |

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
cd dora-sre-portal
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## Seed Data

On first load, the app automatically populates `localStorage` with:

- **3 teams**: Platform, Backend, Frontend
- **6 services**: API Gateway, Auth Service, Payment Service, User Service, Web App, Mobile App
- **50+ deployments** spread over the last 90 days across all environments
- **15 incidents** with varied severities (P1–P4) and statuses (open, investigating, resolved)

To reset and re-seed: open DevTools → Application → Local Storage → delete all `dora_*` keys → refresh.

## Deployment

### Vercel (Recommended)

```bash
npx vercel
```

### Static Export

```bash
npm run build
# serve the .next directory with any Node.js server
npm start
```

### Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY . .
RUN npm ci && npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## Project Structure

```
dora-sre-portal/
├── app/                        # Next.js App Router pages
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Dashboard (/)
│   ├── deployments/page.tsx    # Deployment tracker
│   ├── incidents/
│   │   ├── page.tsx            # Incident list
│   │   └── [id]/page.tsx       # Incident detail
│   └── settings/page.tsx       # Settings
├── components/
│   ├── layout/                 # Sidebar, Header, AppShell
│   ├── dashboard/              # MetricCard, DORACharts, PerformanceLevel
│   ├── deployments/            # DeploymentTable, DeploymentForm
│   ├── incidents/              # IncidentTable, IncidentForm, IncidentDetail
│   ├── settings/               # TeamsManager, ServicesManager
│   └── ui/                     # Modal, Badge, Button
├── lib/
│   ├── store.ts                # localStorage CRUD helpers
│   ├── metrics.ts              # DORA metric calculations
│   └── seed.ts                 # Seed data
└── types/index.ts              # TypeScript interfaces
```

## Data Model

All data lives in `localStorage` under `dora_*` keys as JSON arrays. The interfaces are defined in `types/index.ts`:

- `Team` — id, name, description, createdAt
- `Service` — id, name, teamId, repoUrl, createdAt
- `Deployment` — id, serviceId, teamId, environment, status, commitSha, leadTimeHours, deployedBy, deployedAt, notes
- `Incident` — id, title, description, serviceId, teamId, severity, status, startedAt, resolvedAt?, mttrHours?, rootCause?, actionItems?, createdBy

## License

MIT
