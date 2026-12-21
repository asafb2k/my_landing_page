import React, { useEffect, useRef, useState } from 'react';
import { FiCheck, FiCopy, FiDownload } from 'react-icons/fi';
import { CV_DOWNLOAD_FILENAME, CV_PDF_PATH } from '../constants/cv';
import { profile } from '../data/profile';
import { trackCvDownload } from '../hooks/useTracking';
import Section from './Section';

const FORM_ENDPOINT = 'https://formspree.io/f/xzzvqpyl';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const Contact: React.FC = () => {
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access denied: the mailto link next to this button still works.
    }
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus('sending');
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      if (!response.ok) throw new Error(`Formspree responded ${response.status}`);
      form.reset();
      setStatus('sent');
    } catch (error) {
      console.error('Contact form failed:', error);
      setStatus('error');
    }
  };

  return (
    <Section id="contact" index="05" title="Contact">
      <div
        data-reveal
        className="relative grid gap-10 overflow-hidden rounded-2xl border border-line bg-surface p-6 sm:p-10 lg:grid-cols-2 lg:gap-14"
      >
        <div aria-hidden="true" className="hero-glow absolute -left-40 -top-40 h-96 w-96" />
        <div className="relative">
          <p className="text-3xl font-semibold leading-tight tracking-tight">
            Working on an interesting AI or ML systems problem?
          </p>
          <p className="mt-3 leading-relaxed text-muted">Email me directly, or send a note with the form.</p>
          <p className="mt-6 flex flex-wrap items-center gap-3">
            <a href={`mailto:${profile.email}`} className="link text-lg">
              {profile.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-label="Copy email address"
              title="Copy email address"
              className="rounded border border-line p-2 text-muted transition-colors hover:border-accent hover:text-accent"
            >
              {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
            </button>
            <span role="status" aria-live="polite" className="font-mono text-xs text-accent">
              {copied ? 'Copied' : ''}
            </span>
          </p>
          <p className="mt-5">
            <a
              href={encodeURI(CV_PDF_PATH)}
              download={CV_DOWNLOAD_FILENAME}
              onClick={() => trackCvDownload('contact')}
              className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent"
            >
              <FiDownload aria-hidden="true" size={14} />
              Download CV (PDF)
            </a>
          </p>
        </div>

        <form onSubmit={onSubmit} className="relative space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm text-muted">
              Name
              <input type="text" name="name" required autoComplete="name" className="field" />
            </label>
            <label className="block text-sm text-muted">
              Email
              <input type="email" name="email" required autoComplete="email" className="field" />
            </label>
          </div>
          <label className="block text-sm text-muted">
            Message
            <textarea name="message" required rows={4} className="field" />
          </label>
          {/* Formspree honeypot: bots fill it in, people never see it. */}
          <input type="text" name="_gotcha" tabIndex={-1} aria-hidden="true" autoComplete="off" className="hidden" />

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="rounded-md bg-accent px-5 py-2.5 font-medium text-ink transition-opacity hover:opacity-85 disabled:opacity-50"
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <p role="status" aria-live="polite" className="text-sm">
              {status === 'sent' && <span className="text-accent">Thanks, your message is on its way.</span>}
              {status === 'error' && (
                <span className="text-red-400">That didn’t send. Please email me instead.</span>
              )}
            </p>
          </div>
        </form>
      </div>
    </Section>
  );
};

export default Contact;
