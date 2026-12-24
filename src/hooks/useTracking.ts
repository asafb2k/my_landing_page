import { track } from '@vercel/analytics/react';

export const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || 'G-THYCXSGEMY';

export type OutboundDestination = 'rapidtradeview' | 'zero_hour_remake' | 'github';

const vercelAnalyticsEnabled = import.meta.env.VITE_DISABLE_VERCEL_ANALYTICS !== 'true';

function sendGtagEvent(eventName: string, params: Record<string, string>): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', eventName, params);
}

/** Records an outbound link click in GA4 (plus dedicated custom events for key destinations). */
export function trackOutboundClick(destination: OutboundDestination, linkUrl: string, source?: string): void {
  const baseParams: Record<string, string> = {
    destination,
    link_url: linkUrl,
    ...(source ? { source_page: source } : {}),
  };

  sendGtagEvent('outbound_click', baseParams);

  if (destination === 'rapidtradeview') {
    sendGtagEvent('rapidtradeview_click', {
      link_url: linkUrl,
      ...(source ? { source_page: source } : {}),
    });
  } else if (destination === 'zero_hour_remake') {
    sendGtagEvent('zero_hour_remake_click', {
      link_url: linkUrl,
      ...(source ? { source_page: source } : {}),
    });
  }
}

/** Records a CV download event in GA4 (and Vercel Web Analytics when enabled). */
export function trackCvDownload(source: string): void {
  sendGtagEvent('cv_download', { page: source });
  if (!vercelAnalyticsEnabled) return;
  track('CV Download', { page: source });
}
