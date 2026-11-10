import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-500.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import './index.css';
import App from './App.tsx';

/** The site used to have one route per page. Send those URLs (and unknown ones) to the matching section. */
const LEGACY_ROUTES: Record<string, string> = {
  '/work': '#experience',
  '/projects': '#projects',
  '/about': '#background',
  '/contact': '#contact',
};

const base = import.meta.env.BASE_URL;
const path = `/${window.location.pathname.slice(base.length)}`.replace(/\/+$/, '');
if (path !== '') {
  window.history.replaceState(null, '', base + (LEGACY_ROUTES[path] ?? ''));
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
