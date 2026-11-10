import React from 'react';
import SocialLinks from './SocialLinks';

const Footer: React.FC = () => (
  <footer className="border-t border-line">
    <div className="shell flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
      <p className="font-mono text-xs text-muted">© {new Date().getFullYear()} Asaf Berreby</p>
      <SocialLinks size={18} />
    </div>
  </footer>
);

export default Footer;
