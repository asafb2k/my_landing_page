import { track } from '@vercel/analytics/react';

const vercelAnalyticsEnabled = import.meta.env.VITE_DISABLE_VERCEL_ANALYTICS !== 'true';

/** Records a CV download in Vercel Web Analytics. The link itself handles the download. */
export function trackCvDownload(source: string): void {
  if (!vercelAnalyticsEnabled) return;
  track('CV Download', { page: source });
}
