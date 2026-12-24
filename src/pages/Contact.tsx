import React, { useState } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiCheck, FiCopy, FiDownload, FiMail } from 'react-icons/fi';
import { CV_DOWNLOAD_FILENAME, CV_PDF_PATH } from '../constants/cv';
import { trackCvDownload, trackOutboundClick } from '../hooks/useTracking';

const FORM_ENDPOINT = 'https://formspree.io/f/xzzvqpyl';

type FormStatus = 'idle' | 'sending' | 'sent' | 'error';

const Contact: React.FC = () => {
  const [emailCopied, setEmailCopied] = useState(false);
  const [status, setStatus] = useState<FormStatus>('idle');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('asafb2k@gmail.com');
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      // Mailto link remains available beside the copy button.
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus('sending');
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="page-enter mx-auto max-w-5xl px-6 py-12">
      <header className="mb-12 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Contact</h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400 sm:text-base">
          Reach out directly by email, connect on LinkedIn or GitHub, or send a note using the form below.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Direct Links & CV */}
        <section className="surface-card flex flex-col justify-between rounded-xl p-7">
          <div>
            <h2 className="text-xl font-bold text-white">Get in Touch</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              Always glad to connect on machine learning engineering, AI systems, distributed infrastructure, and
              interesting technical problems.
            </p>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-700/60 bg-slate-900/70 px-4 py-3">
                <a
                  href="mailto:asafb2k@gmail.com"
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-blue-400 hover:text-blue-300"
                >
                  <FiMail aria-hidden="true" size={16} />
                  asafb2k@gmail.com
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 px-2.5 py-1 font-mono text-xs text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white"
                >
                  {emailCopied ? (
                    <>
                      <FiCheck aria-hidden="true" size={13} className="text-blue-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <FiCopy aria-hidden="true" size={13} />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href="https://www.linkedin.com/in/asaf-ishay-bereby-data-science/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-slate-700/60 bg-slate-900/70 px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-blue-400/40 hover:text-white"
              >
                <span className="inline-flex items-center gap-2.5">
                  <FaLinkedin aria-hidden="true" size={16} className="text-blue-400" />
                  LinkedIn
                </span>
                <span className="font-mono text-xs text-slate-400">/in/asaf-ishay-bereby-data-science ↗</span>
              </a>

              <a
                href="https://github.com/asafb2k"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackOutboundClick('github', 'https://github.com/asafb2k', 'contact')}
                className="flex items-center justify-between rounded-lg border border-slate-700/60 bg-slate-900/70 px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-blue-400/40 hover:text-white"
              >
                <span className="inline-flex items-center gap-2.5">
                  <FaGithub aria-hidden="true" size={16} className="text-blue-400" />
                  GitHub
                </span>
                <span className="font-mono text-xs text-slate-400">@asafb2k ↗</span>
              </a>
            </div>
          </div>

          <div className="mt-7 pt-5 border-t border-slate-800/80">
            <a
              href={encodeURI(CV_PDF_PATH)}
              download={CV_DOWNLOAD_FILENAME}
              onClick={() => trackCvDownload('/contact')}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:-translate-y-0.5 hover:bg-blue-400"
            >
              <FiDownload aria-hidden="true" size={15} />
              Download CV (PDF)
            </a>
          </div>
        </section>

        {/* Contact Form */}
        <section className="surface-card rounded-xl p-7">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-300">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                autoComplete="name"
                className="mt-1.5 block w-full rounded-lg border border-slate-700/80 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-300">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                autoComplete="email"
                className="mt-1.5 block w-full rounded-lg border border-slate-700/80 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-300">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                className="mt-1.5 block w-full rounded-lg border border-slate-700/80 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <input type="text" name="_gotcha" tabIndex={-1} aria-hidden="true" autoComplete="off" className="hidden" />

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full rounded-lg bg-blue-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-colors hover:bg-blue-400 disabled:opacity-50"
            >
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>

            <p role="status" aria-live="polite" className="min-h-[1.25rem] text-sm">
              {status === 'sent' && <span className="text-blue-400">Thanks — your message is on its way.</span>}
              {status === 'error' && (
                <span className="text-red-400">Something went wrong. Please email asafb2k@gmail.com directly.</span>
              )}
            </p>
          </form>
        </section>
      </div>
    </div>
  );
};

export default Contact;
