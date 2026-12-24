import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt } from 'react-icons/fa';
import { FiArrowRight, FiArrowUpRight, FiDownload } from 'react-icons/fi';
import { CV_DOWNLOAD_FILENAME, CV_PDF_PATH } from '../constants/cv';
import { trackCvDownload, trackOutboundClick } from '../hooks/useTracking';

const domains = [
  'Deep Learning',
  'Machine Learning',
  'Computer Vision',
  'Agentic AI',
  'Software & Data Engineering',
];

const Home: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('asafb2k@gmail.com');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard denied: direct email is also linked on Contact.
    }
  };

  return (
    <div className="page-enter mx-auto max-w-5xl px-6 pb-10 pt-8 sm:pt-10">
      {/* Centered Hero */}
      <section className="text-center">
        <img
          src={`${import.meta.env.BASE_URL}asafs_image.jpeg`}
          alt="Asaf Ishay Berreby"
          width={128}
          height={128}
          className="mx-auto mb-5 h-28 w-28 rounded-full object-cover shadow-xl ring-2 ring-slate-700/80 ring-offset-4 ring-offset-[#0B1120] sm:h-32 sm:w-32"
        />

        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Asaf Ishay Berreby
        </h1>

        <p className="mt-2.5 text-lg font-medium text-blue-400 sm:text-xl">
          Machine Learning &amp; AI Engineer
        </p>

        <ul
          aria-label="Core engineering domains"
          className="mx-auto mt-4 flex max-w-3xl flex-wrap items-center justify-center gap-2"
        >
          {domains.map((domain) => (
            <li
              key={domain}
              className="rounded-full border border-slate-700/70 bg-slate-900/75 px-3 py-1 text-xs font-medium text-slate-300 sm:text-[13px]"
            >
              {domain}
            </li>
          ))}
        </ul>

        <p className="mt-4 inline-flex items-center justify-center gap-1.5 text-sm text-slate-400">
          <FaMapMarkerAlt aria-hidden="true" size={13} className="text-slate-500" />
          Israel
        </p>

        <div className="mt-4 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            title="Copy asafb2k@gmail.com"
            className="relative rounded-lg p-2 text-slate-300 transition-colors hover:bg-slate-800/60 hover:text-white"
          >
            <FaEnvelope size={22} />
            {copied && (
              <span className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono text-xs text-blue-300 shadow-lg">
                Copied!
              </span>
            )}
          </button>
          <a
            href="https://github.com/asafb2k"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackOutboundClick('github', 'https://github.com/asafb2k', 'home_hero')}
            aria-label="GitHub"
            title="GitHub"
            className="rounded-lg p-2 text-slate-300 transition-colors hover:bg-slate-800/60 hover:text-white"
          >
            <FaGithub size={22} />
          </a>
          <a
            href="https://www.linkedin.com/in/asaf-ishay-bereby-data-science/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="rounded-lg p-2 text-slate-300 transition-colors hover:bg-slate-800/60 hover:text-white"
          >
            <FaLinkedin size={22} />
          </a>
        </div>

        <div className="mt-5">
          <a
            href={encodeURI(CV_PDF_PATH)}
            download={CV_DOWNLOAD_FILENAME}
            onClick={() => trackCvDownload('/')}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:-translate-y-0.5 hover:bg-blue-400"
          >
            <FiDownload aria-hidden="true" size={16} />
            Download CV
          </a>
        </div>
      </section>

      {/* Ordered 2x2 Summary Grid: 1. Experience · 2. Education · 3. RapidTradeView · 4. AI Systems & Other */}
      <section aria-label="Highlights" className="mt-10 grid gap-5 md:grid-cols-2">
        {/* Card 1 (Top-Left): Experience */}
        <article className="surface-card surface-card-interactive flex flex-col rounded-xl p-6">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="inline-flex items-center rounded-md border border-slate-700/60 bg-white/[0.04] px-2.5 py-1.5">
              <img
                src={`${import.meta.env.BASE_URL}logos/rakuten-viber.svg`}
                alt="Rakuten Viber"
                className="h-4 w-auto object-contain"
              />
            </div>
            <span className="font-mono text-xs text-slate-400">2026 – Present</span>
          </div>
          <h2 className="text-lg font-semibold tracking-tight text-white">
            ML Engineer at Rakuten Viber
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Part of the data infrastructure group, supporting data scientists with reliable, scalable production ML
            workflows. Previously spent 5 years at LSports building a 10+ model real-time sports computer vision
            pipeline (PyTorch, NVIDIA Triton, TensorRT).
          </p>
          <div className="mt-auto pt-4">
            <Link
              to="/work"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 transition-colors hover:text-blue-300"
            >
              View work experience
              <FiArrowRight aria-hidden="true" size={13} />
            </Link>
          </div>
        </article>

        {/* Card 2 (Top-Right): Education */}
        <article className="surface-card surface-card-interactive flex flex-col rounded-xl p-6">
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="tech-chip">Open Univ. · SCE</span>
            <span className="font-mono text-xs text-slate-400">2025 – Present</span>
          </div>
          <h2 className="text-lg font-semibold tracking-tight text-white">
            M.Sc. in Computer Science &amp; Production ML
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Pursuing M.Sc. in Computer Science at The Open University of Israel (B.Sc. Software Engineering, Data
            Science track, SCE). Specializing in end-to-end engineering across PyTorch, NVIDIA Triton, TensorRT,
            Kubernetes, AWS, GCP, Kafka &amp; Redis.
          </p>
          <div className="mt-auto pt-4">
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 transition-colors hover:text-blue-300"
            >
              Education &amp; skills
              <FiArrowRight aria-hidden="true" size={13} />
            </Link>
          </div>
        </article>

        {/* Card 3 (Bottom-Left): RapidTradeView Custom Featured Tile with Official Emerald Open-Chevron Logo */}
        <a
          href="https://www.rapidtradeview.trade/asaf"
          target="_blank"
          rel="noopener"
          onClick={() => trackOutboundClick('rapidtradeview', 'https://www.rapidtradeview.trade/asaf', 'home_card')}
          className="group relative flex flex-col overflow-hidden rounded-xl border border-emerald-500/30 bg-gradient-to-br from-[#0B121D] via-[#121D2D] to-[#13222E] p-6 shadow-[inset_0_1px_0_0_rgba(16,185,129,0.18),0_10px_28px_-16px_rgba(2,6,23,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/60"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <img
                src={`${import.meta.env.BASE_URL}logos/rapidtradeview.svg`}
                alt="RapidTradeView"
                width={34}
                height={34}
                className="h-8 w-8 shrink-0 rounded-lg shadow-sm"
              />
              <span className="text-lg font-bold tracking-[-0.025em] text-[#EDF1F7] transition-colors group-hover:text-emerald-300">
                RapidTradeView
              </span>
              <FiArrowUpRight
                aria-hidden="true"
                size={16}
                className="text-emerald-400/80 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-300"
              />
            </div>
            <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
              13-Tool MCP
            </span>
          </div>
          <p className="mt-1 text-sm leading-relaxed text-slate-300">
            Full-stack Web &amp; Android US stock/ETF platform (Next.js, Rust, PostgreSQL, React Native) with an AI
            recommendation &amp; multi-signal ranking engine, live public S&amp;P 500 eval scoreboard, and 13-tool OAuth
            2.1 MCP server.
          </p>
          <div className="mt-auto flex items-center justify-between gap-3 pt-4">
            <span className="font-mono text-xs text-emerald-400 group-hover:text-emerald-300">
              rapidtradeview.trade ↗
            </span>
            <span className="font-mono text-[11px] text-slate-400">Web · Android · MCP</span>
          </div>
        </a>

        {/* Card 4 (Bottom-Right): AI Systems & Other Engineering */}
        <article className="surface-card surface-card-interactive flex flex-col rounded-xl p-6">
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="tech-chip">MCP · RTX 4090 · LoRA</span>
            <span className="font-mono text-xs text-blue-400">1.1–2.2× Speed-Up</span>
          </div>
          <h2 className="text-lg font-semibold tracking-tight text-white">
            AI Systems &amp; Multi-Agent Engineering
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Autonomous Multi-Agent Engineering Platform (4-agent MCP orchestration, shared memory, tool calling, local
            RTX 4090 LoRA pipelines) alongside System-1 Decision-Model Serving (elephant-1 1.1–2.2× speed-up, bison-1
            31B on-GPU).
          </p>
          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 transition-colors hover:text-blue-300"
            >
              Explore AI systems
              <FiArrowRight aria-hidden="true" size={13} />
            </Link>
            <a
              href="https://github.com/asafb2k/system_one_models_serving"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackOutboundClick('github', 'https://github.com/asafb2k/system_one_models_serving', 'home_card')
              }
              className="inline-flex items-center gap-1 font-mono text-xs text-slate-400 transition-colors hover:text-blue-300"
            >
              system_one_models_serving
              <FiArrowUpRight aria-hidden="true" size={13} />
            </a>
          </div>
        </article>
      </section>
    </div>
  );
};

export default Home;
