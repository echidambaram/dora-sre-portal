import { Team, Service, Deployment, Incident } from '@/types';

const now = new Date();

function daysAgo(days: number): string {
  const d = new Date(now);
  d.setDate(d.getDate() - days);
  return d.toISOString();
}

function hoursAgo(hours: number): string {
  const d = new Date(now);
  d.setHours(d.getHours() - hours);
  return d.toISOString();
}

function randomSha(): string {
  return Math.random().toString(16).slice(2, 10) + Math.random().toString(16).slice(2, 10);
}

export const seedTeams: Team[] = [
  {
    id: 'team-platform',
    name: 'Platform',
    description: 'Infrastructure and platform engineering team responsible for CI/CD, observability, and core services.',
    createdAt: daysAgo(365),
  },
  {
    id: 'team-backend',
    name: 'Backend',
    description: 'Backend engineering team building APIs, microservices, and data pipelines.',
    createdAt: daysAgo(365),
  },
  {
    id: 'team-frontend',
    name: 'Frontend',
    description: 'Frontend engineering team building web and mobile applications.',
    createdAt: daysAgo(365),
  },
];

export const seedServices: Service[] = [
  {
    id: 'svc-api-gateway',
    name: 'API Gateway',
    teamId: 'team-platform',
    repoUrl: 'https://github.com/example/api-gateway',
    createdAt: daysAgo(300),
  },
  {
    id: 'svc-auth',
    name: 'Auth Service',
    teamId: 'team-backend',
    repoUrl: 'https://github.com/example/auth-service',
    createdAt: daysAgo(300),
  },
  {
    id: 'svc-payment',
    name: 'Payment Service',
    teamId: 'team-backend',
    repoUrl: 'https://github.com/example/payment-service',
    createdAt: daysAgo(280),
  },
  {
    id: 'svc-user',
    name: 'User Service',
    teamId: 'team-backend',
    repoUrl: 'https://github.com/example/user-service',
    createdAt: daysAgo(290),
  },
  {
    id: 'svc-webapp',
    name: 'Web App',
    teamId: 'team-frontend',
    repoUrl: 'https://github.com/example/web-app',
    createdAt: daysAgo(320),
  },
  {
    id: 'svc-mobile',
    name: 'Mobile App',
    teamId: 'team-frontend',
    repoUrl: 'https://github.com/example/mobile-app',
    createdAt: daysAgo(250),
  },
];

const deployedByOptions = ['alice@example.com', 'bob@example.com', 'carol@example.com', 'dave@example.com', 'eve@example.com'];
const serviceIds = seedServices.map(s => s.id);
const serviceTeamMap: Record<string, string> = {
  'svc-api-gateway': 'team-platform',
  'svc-auth': 'team-backend',
  'svc-payment': 'team-backend',
  'svc-user': 'team-backend',
  'svc-webapp': 'team-frontend',
  'svc-mobile': 'team-frontend',
};

function weightedStatus(): 'success' | 'failed' | 'rollback' {
  const r = Math.random();
  if (r < 0.82) return 'success';
  if (r < 0.92) return 'failed';
  return 'rollback';
}

function weightedEnv(): 'dev' | 'staging' | 'prod' {
  const r = Math.random();
  if (r < 0.35) return 'dev';
  if (r < 0.6) return 'staging';
  return 'prod';
}

export const seedDeployments: Deployment[] = (() => {
  const deployments: Deployment[] = [];
  let counter = 1;

  // Generate ~55 deployments spread over 90 days
  for (let day = 90; day >= 0; day--) {
    // 0-2 deployments per day
    const count = Math.floor(Math.random() * 3);
    for (let j = 0; j < count; j++) {
      const serviceId = serviceIds[Math.floor(Math.random() * serviceIds.length)];
      const env = weightedEnv();
      const status = weightedStatus();
      const leadTime = parseFloat((Math.random() * 23 + 0.5).toFixed(2));
      const deployedAt = daysAgo(day);

      deployments.push({
        id: `deploy-${String(counter).padStart(3, '0')}`,
        serviceId,
        teamId: serviceTeamMap[serviceId],
        environment: env,
        status,
        commitSha: randomSha(),
        leadTimeHours: leadTime,
        deployedBy: deployedByOptions[Math.floor(Math.random() * deployedByOptions.length)],
        deployedAt,
        notes: status === 'failed' ? 'Deployment failed due to health check timeout.' : status === 'rollback' ? 'Rolled back due to elevated error rate post-deploy.' : '',
      });
      counter++;
    }
  }

  // Ensure we have at least 50
  while (deployments.length < 52) {
    const serviceId = serviceIds[Math.floor(Math.random() * serviceIds.length)];
    const env = weightedEnv();
    const status = weightedStatus();
    const day = Math.floor(Math.random() * 85) + 1;
    deployments.push({
      id: `deploy-${String(counter).padStart(3, '0')}`,
      serviceId,
      teamId: serviceTeamMap[serviceId],
      environment: env,
      status,
      commitSha: randomSha(),
      leadTimeHours: parseFloat((Math.random() * 20 + 0.5).toFixed(2)),
      deployedBy: deployedByOptions[Math.floor(Math.random() * deployedByOptions.length)],
      deployedAt: daysAgo(day),
      notes: '',
    });
    counter++;
  }

  return deployments.sort((a, b) => new Date(b.deployedAt).getTime() - new Date(a.deployedAt).getTime());
})();

export const seedIncidents: Incident[] = [
  {
    id: 'inc-001',
    title: 'API Gateway 503 errors — elevated failure rate',
    description: 'API Gateway started returning 503 errors affecting all downstream services. Error rate spiked to 45%.',
    serviceId: 'svc-api-gateway',
    teamId: 'team-platform',
    severity: 'P1',
    status: 'resolved',
    startedAt: daysAgo(85),
    resolvedAt: hoursAgo(85 * 24 - 3),
    mttrHours: 3.1,
    rootCause: 'Misconfigured rate limiting rule pushed in the previous deployment caused cascading failures.',
    actionItems: '1. Add rate limit config validation to CI pipeline.\n2. Implement canary deployments for gateway changes.',
    createdBy: 'alice@example.com',
  },
  {
    id: 'inc-002',
    title: 'Payment Service — database connection pool exhausted',
    description: 'Payment service unable to process transactions due to connection pool exhaustion.',
    serviceId: 'svc-payment',
    teamId: 'team-backend',
    severity: 'P1',
    status: 'resolved',
    startedAt: daysAgo(75),
    resolvedAt: hoursAgo(75 * 24 - 1.5),
    mttrHours: 1.5,
    rootCause: 'Connection leak introduced in auth middleware not closing DB connections properly.',
    actionItems: '1. Fix connection leak in auth middleware.\n2. Add connection pool metrics to alerting.',
    createdBy: 'bob@example.com',
  },
  {
    id: 'inc-003',
    title: 'Auth Service — JWT validation failures',
    description: 'Users unable to authenticate. JWT tokens failing validation across all services.',
    serviceId: 'svc-auth',
    teamId: 'team-backend',
    severity: 'P2',
    status: 'resolved',
    startedAt: daysAgo(68),
    resolvedAt: hoursAgo(68 * 24 - 5),
    mttrHours: 5.2,
    rootCause: 'Secret key rotation not properly propagated to all auth service replicas.',
    actionItems: '1. Implement rolling restart after secret rotation.\n2. Add JWT validation smoke test post-deploy.',
    createdBy: 'carol@example.com',
  },
  {
    id: 'inc-004',
    title: 'Web App — blank page on dashboard load',
    description: 'Dashboard page renders blank for ~30% of users after latest deployment.',
    serviceId: 'svc-webapp',
    teamId: 'team-frontend',
    severity: 'P2',
    status: 'resolved',
    startedAt: daysAgo(60),
    resolvedAt: hoursAgo(60 * 24 - 8),
    mttrHours: 8.0,
    rootCause: 'Unhandled null reference in dashboard component when user has no recent activity.',
    actionItems: '1. Add null guards in dashboard component.\n2. Improve E2E test coverage for empty states.',
    createdBy: 'dave@example.com',
  },
  {
    id: 'inc-005',
    title: 'User Service — slow response times (P99 > 10s)',
    description: 'User service response times degraded significantly, P99 latency above 10 seconds.',
    serviceId: 'svc-user',
    teamId: 'team-backend',
    severity: 'P2',
    status: 'resolved',
    startedAt: daysAgo(55),
    resolvedAt: hoursAgo(55 * 24 - 4),
    mttrHours: 4.3,
    rootCause: 'Missing database index on user_sessions table causing full table scans.',
    actionItems: '1. Add composite index on (user_id, created_at).\n2. Add slow query alerting.',
    createdBy: 'eve@example.com',
  },
  {
    id: 'inc-006',
    title: 'Mobile App — push notifications not delivered',
    description: 'Push notifications failing to deliver to iOS devices after certificate update.',
    serviceId: 'svc-mobile',
    teamId: 'team-frontend',
    severity: 'P3',
    status: 'resolved',
    startedAt: daysAgo(50),
    resolvedAt: hoursAgo(50 * 24 - 12),
    mttrHours: 12.0,
    rootCause: 'APN certificate expired and renewal was not applied to production config.',
    actionItems: '1. Add certificate expiry monitoring.\n2. Document certificate renewal runbook.',
    createdBy: 'alice@example.com',
  },
  {
    id: 'inc-007',
    title: 'API Gateway — memory leak causing OOM restarts',
    description: 'API Gateway pods restarting every 2-3 hours due to out-of-memory condition.',
    serviceId: 'svc-api-gateway',
    teamId: 'team-platform',
    severity: 'P2',
    status: 'resolved',
    startedAt: daysAgo(44),
    resolvedAt: hoursAgo(44 * 24 - 6),
    mttrHours: 6.5,
    rootCause: 'Memory leak in request logging middleware accumulating large buffers.',
    actionItems: '1. Fix buffer cleanup in logging middleware.\n2. Add memory usage alerting.',
    createdBy: 'bob@example.com',
  },
  {
    id: 'inc-008',
    title: 'Payment Service — duplicate charges reported',
    description: 'Small subset of customers reporting duplicate charges on their accounts.',
    serviceId: 'svc-payment',
    teamId: 'team-backend',
    severity: 'P1',
    status: 'resolved',
    startedAt: daysAgo(38),
    resolvedAt: hoursAgo(38 * 24 - 2),
    mttrHours: 2.2,
    rootCause: 'Idempotency key not persisted before charging causing retries to re-process.',
    actionItems: '1. Fix idempotency key persistence order.\n2. Add duplicate charge detection monitoring.\n3. Refund affected customers.',
    createdBy: 'carol@example.com',
  },
  {
    id: 'inc-009',
    title: 'Auth Service — high CPU usage',
    description: 'Auth service CPU usage spiked to 95% causing token generation slowdowns.',
    serviceId: 'svc-auth',
    teamId: 'team-backend',
    severity: 'P3',
    status: 'resolved',
    startedAt: daysAgo(30),
    resolvedAt: hoursAgo(30 * 24 - 18),
    mttrHours: 18.0,
    rootCause: 'Inefficient regex in input validation causing excessive CPU during peak load.',
    actionItems: '1. Optimize input validation regex.\n2. Add CPU usage alerting threshold.',
    createdBy: 'dave@example.com',
  },
  {
    id: 'inc-010',
    title: 'Web App — CDN cache poisoning',
    description: 'Incorrect content served to some users due to CDN cache key misconfiguration.',
    serviceId: 'svc-webapp',
    teamId: 'team-frontend',
    severity: 'P2',
    status: 'resolved',
    startedAt: daysAgo(22),
    resolvedAt: hoursAgo(22 * 24 - 7),
    mttrHours: 7.0,
    rootCause: 'CDN cache key did not include user-region header, causing cross-region content mix.',
    actionItems: '1. Fix CDN cache key configuration.\n2. Add cache validation tests.',
    createdBy: 'eve@example.com',
  },
  {
    id: 'inc-011',
    title: 'User Service — email verification emails not sending',
    description: 'New user registrations not receiving verification emails for past 4 hours.',
    serviceId: 'svc-user',
    teamId: 'team-backend',
    severity: 'P3',
    status: 'resolved',
    startedAt: daysAgo(15),
    resolvedAt: hoursAgo(15 * 24 - 3),
    mttrHours: 3.5,
    rootCause: 'SMTP provider API key expired, email queue backing up silently.',
    actionItems: '1. Add API key expiry monitoring.\n2. Add email delivery rate alerting.',
    createdBy: 'alice@example.com',
  },
  {
    id: 'inc-012',
    title: 'API Gateway — TLS certificate nearing expiry',
    description: 'TLS certificate for api.example.com will expire in 3 days. Urgent renewal required.',
    serviceId: 'svc-api-gateway',
    teamId: 'team-platform',
    severity: 'P3',
    status: 'resolved',
    startedAt: daysAgo(10),
    resolvedAt: hoursAgo(10 * 24 - 2),
    mttrHours: 2.0,
    rootCause: 'Certificate auto-renewal job failed silently due to DNS propagation delay.',
    actionItems: '1. Fix auto-renewal DNS validation.\n2. Add 30-day pre-expiry alerting.',
    createdBy: 'bob@example.com',
  },
  {
    id: 'inc-013',
    title: 'Payment Service — increased error rate post-deploy',
    description: 'Error rate increased from 0.1% to 3.5% immediately after v2.4.1 deployment.',
    serviceId: 'svc-payment',
    teamId: 'team-backend',
    severity: 'P2',
    status: 'investigating',
    startedAt: daysAgo(3),
    createdBy: 'carol@example.com',
  },
  {
    id: 'inc-014',
    title: 'Mobile App — crash on Android 14 devices',
    description: 'Mobile app crashing on launch for users running Android 14. Crash rate 8%.',
    serviceId: 'svc-mobile',
    teamId: 'team-frontend',
    severity: 'P2',
    status: 'investigating',
    startedAt: daysAgo(1),
    createdBy: 'dave@example.com',
  },
  {
    id: 'inc-015',
    title: 'Web App — 404 errors on static assets',
    description: 'Some static assets (images, fonts) returning 404 after deployment. Affecting ~5% of page loads.',
    serviceId: 'svc-webapp',
    teamId: 'team-frontend',
    severity: 'P4',
    status: 'open',
    startedAt: hoursAgo(4),
    createdBy: 'eve@example.com',
  },
];
