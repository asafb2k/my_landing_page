import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const vercelAnalyticsEnabled = import.meta.env.VITE_DISABLE_VERCEL_ANALYTICS !== 'true';

const Layout: React.FC = () => {
  const location = useLocation();
  const path = `${location.pathname}${location.search}`;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="canvas-glow flex min-h-screen flex-col bg-[#0B1120] text-slate-100">
      {vercelAnalyticsEnabled && <Analytics route={path} path={path} />}
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
