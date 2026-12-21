import React, { useEffect, useState } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { CV_PDF_PATH } from '../constants/cv';
import { trackCvDownload } from '../hooks/useTracking';

const navLinks = [
  { name: 'AI Systems', id: 'projects' },
  { name: 'Experience', id: 'experience' },
  { name: 'Skills', id: 'skills' },
  { name: 'Contact', id: 'contact' },
];

/** Tracks which section crosses the middle of the viewport, to highlight its nav link. */
function useActiveSection(ids: string[]): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    for (const id of ids) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

const sectionIds = navLinks.map((link) => link.id);

const Header: React.FC = () => {
  const active = useActiveSection(sectionIds);

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-ink/85 backdrop-blur">
      <nav aria-label="Main" className="shell flex h-14 items-center justify-between gap-4">
        <a href="#top" className="py-2 font-mono text-sm font-medium text-fg transition-colors hover:text-accent">
          <span className="sm:hidden">AB</span>
          <span className="hidden sm:inline">Asaf Berreby</span>
        </a>
        <div className="flex items-center gap-4 sm:gap-7">
          <ul className="flex items-center gap-4 font-mono text-xs sm:gap-7 sm:text-[13px]">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={active === link.id ? 'location' : undefined}
                  className={`py-2 transition-colors hover:text-fg ${active === link.id ? 'text-accent' : 'text-muted'}`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={encodeURI(CV_PDF_PATH)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCvDownload('header')}
            className="hidden items-center gap-1 rounded-md border border-line bg-surface/70 px-2.5 py-1 font-mono text-xs text-fg transition-colors hover:border-accent hover:text-accent sm:inline-flex"
          >
            CV
            <FiArrowUpRight aria-hidden="true" size={13} />
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Header;
