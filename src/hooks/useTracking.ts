import { track } from '@vercel/analytics/react';

const vercelAnalyticsEnabled = import.meta.env.VITE_DISABLE_VERCEL_ANALYTICS !== 'true';

/** Records a CV download event when Vercel Web Analytics is enabled. */
export function trackCvDownload(source: string): void {
  if (!vercelAnalyticsEnabled) return;
  track('CV Download', { page: source });
}
