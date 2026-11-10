import { track } from '@vercel/analytics/react';

/** Records a CV download in Vercel Web Analytics. The link itself handles the download. */
export function trackCvDownload(source: string): void {
  track('CV Download', { page: source });
}
