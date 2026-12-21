import React from 'react';
import { FiDownload, FiMail } from 'react-icons/fi';
import { CV_DOWNLOAD_FILENAME, CV_PDF_PATH } from '../constants/cv';
import { profile } from '../data/profile';
import { trackCvDownload } from '../hooks/useTracking';
import SocialLinks from './SocialLinks';

const corners = [
  'left-0 top-0 border-l-2 border-t-2',
  'right-0 top-0 border-r-2 border-t-2',
  'bottom-0 left-0 border-b-2 border-l-2',
  'bottom-0 right-0 border-b-2 border-r-2',
];

/** Clean architecturally framed portrait with corner brackets and mono status tag. */
const Portrait: React.FC = () => (
  <figure className="relative mx-auto w-52 sm:w-64 md:mx-0 md:w-80">
    <div aria-hidden="true" className="hero-glow absolute -inset-24 -z-10" />
    <div className="relative overflow-hidden rounded-md">
      <img
        src={`${import.meta.env.BASE_URL}asaf.webp`}
        alt="Portrait of Asaf Berreby"
        width={448}
        height={448}
        fetchPriority="high"
        decoding="async"
        className="aspect-square w-full object-cover"
      />
    </div>
    <div aria-hidden="true" className="detect-box absolute -inset-3 border border-accent/40">
      {corners.map((corner) => (
        <span key={corner} className={`absolute h-5 w-5 border-accent ${corner}`} />
      ))}
    </div>
    <figcaption
      aria-hidden="true"
      className="detect-label absolute -left-3 -top-3 -translate-y-full bg-accent px-2 py-0.5 font-mono text-xs font-medium text-ink"
    >
      {profile.portraitBadge}
    </figcaption>
  </figure>
);

const Hero: React.FC = () => (
  <section className="relative isolate overflow-hidden">
    <div aria-hidden="true" className="hero-grid absolute inset-0 -z-10" />
    <div className="shell grid items-center gap-12 pb-16 pt-16 md:grid-cols-[1fr_auto] md:gap-16 md:py-24">
      <div className="rise order-last md:order-none">
        <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 font-mono text-xs text-muted">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          {profile.now}
        </p>
        <h1 className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
          Asaf Ishay
          <br />
          Berreby
        </h1>
        <p className="mt-5 font-mono text-sm text-accent">
          {profile.role} · {profile.focus}
        </p>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-fg/90 sm:text-xl">{profile.intro}</p>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">{profile.bio}</p>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-5">
          <a
            href={encodeURI(CV_PDF_PATH)}
            download={CV_DOWNLOAD_FILENAME}
            onClick={() => trackCvDownload('hero')}
            className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 font-medium text-ink shadow-[0_0_32px_-6px] shadow-accent/50 transition-transform hover:-translate-y-0.5"
          >
            <FiDownload aria-hidden="true" />
            Download CV
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-md border border-line bg-ink/60 px-5 py-2.5 font-medium transition-colors hover:border-accent hover:text-accent"
          >
            <FiMail aria-hidden="true" />
            Get in touch
          </a>
          <SocialLinks size={22} />
        </div>
      </div>

      <Portrait />
    </div>
  </section>
);

export default Hero;
