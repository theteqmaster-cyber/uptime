export type ServiceStatus = 'up' | 'degraded' | 'down' | 'checking';

export interface MonitoredService {
  id: string;
  name: string;
  url: string;
  displayDomain: string;
  hostPlatform: 'Vercel' | 'Render' | 'Vercel / Render';
  description: string;
  iconName: string;
  status: ServiceStatus;
  statusCode?: number;
  responseTimeMs?: number;
  lastChecked?: string;
  errorMessage?: string;
}

export interface CheckResult {
  url: string;
  status: ServiceStatus;
  statusCode: number;
  responseTimeMs: number;
  checkedAt: string;
  error?: string;
}
