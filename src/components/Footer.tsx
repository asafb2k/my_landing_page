import React, { useState } from 'react';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import { trackOutboundClick } from '../hooks/useTracking';

const Footer: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('asafb2k@gmail.com');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: mailto link available on Contact page.
    }
  };

  return (
    <footer className="border-t border-slate-800/80 bg-[#0B1120] text-slate-400">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-6 sm:flex-row">
        <div className="text-sm text-slate-400">© {new Date().getFullYear()} Asaf Berreby</div>
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/asafb2k"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackOutboundClick('github', 'https://github.com/asafb2k', 'footer')}
            aria-label="GitHub"
            title="GitHub"
            className="text-slate-400 transition-colors hover:text-white"
          >
            <FaGithub size={19} />
          </a>
          <a
            href="https://www.linkedin.com/in/asaf-ishay-bereby-data-science/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="text-slate-400 transition-colors hover:text-white"
          >
            <FaLinkedin size={19} />
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            title="Copy email address"
            className="relative text-slate-400 transition-colors hover:text-white"
          >
            <FaEnvelope size={19} />
            {copied && (
              <span className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono text-xs text-blue-300 shadow-lg">
                Copied!
              </span>
            )}
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
