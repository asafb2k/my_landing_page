import React from 'react';
import { FiArrowUpRight, FiCpu, FiGitBranch } from 'react-icons/fi';
import { trackOutboundClick } from '../hooks/useTracking';

const Projects: React.FC = () => {
  return (
    <div className="page-enter mx-auto max-w-5xl px-6 py-9">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">AI Systems &amp; Projects</h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
          Production full-stack AI platforms, multi-agent orchestration systems, and single-GPU inference serving
          optimizations.
        </p>
      </header>

      <div className="space-y-5">
        {/* Featured Full-Width: RapidTradeView */}
        <article className="surface-card surface-card-interactive rounded-xl border-emerald-500/30 p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <img
                src={`${import.meta.env.BASE_URL}logos/rapidtradeview.svg`}
                alt="RapidTradeView"
                width={44}
                height={44}
                className="h-11 w-11 shrink-0 rounded-lg shadow-sm"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-2xl font-bold tracking-tight text-white">RapidTradeView</h2>
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs text-emerald-300">
                    Web, Android &amp; MCP · Production
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-slate-400">
                  Full-stack US stock &amp; ETF intelligence platform with live AI evals and OAuth 2.1 MCP server
                </p>
              </div>
            </div>
            <a
              href="https://www.rapidtradeview.trade/asaf"
              target="_blank"
              rel="noopener"
              onClick={() =>
                trackOutboundClick('rapidtradeview', 'https://www.rapidtradeview.trade/asaf', 'projects_card')
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-300 transition-colors hover:bg-emerald-500/20 hover:text-white"
            >
              rapidtradeview.trade
              <FiArrowUpRight aria-hidden="true" size={15} />
            </a>
          </div>

          <div className="mt-4 grid gap-5 border-y border-slate-800/80 py-4 md:grid-cols-2">
            <p className="text-sm leading-relaxed text-slate-300">
              Architected a full-stack US stock &amp; ETF intelligence platform (
              <strong className="font-semibold text-white">Next.js, Rust, PostgreSQL, React Native</strong>) featuring
              an <strong className="font-semibold text-white">AI recommendation &amp; multi-signal ranking engine</strong>{' '}
              that synthesizes market data, technicals, analyst consensus, SEC/congressional filings, and sentiment into
              daily ranked picks.
            </p>
            <p className="text-sm leading-relaxed text-slate-300">
              Built a <strong className="font-semibold text-white">live public AI evaluation scoreboard</strong>{' '}
              continuously auditing every historical pick against the S&amp;P 500 (realized P&amp;L, hit rate, winners
              &amp; losers), alongside a production{' '}
              <strong className="font-semibold text-white">13-tool MCP server (OAuth 2.1)</strong> integrating live
              market intelligence into Claude, Cursor, and autonomous agents.
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {['Next.js', 'Rust', 'PostgreSQL', 'React Native', 'MCP (OAuth 2.1)', 'Multi-Signal Ranking', 'Live Evals'].map(
                (tag) => (
                  <span key={tag} className="tech-chip">
                    {tag}
                  </span>
                ),
              )}
            </div>
            <span className="font-mono text-xs text-blue-400">13 MCP Tools · S&amp;P 500 Audited</span>
          </div>
        </article>

        {/* Secondary 2-Column Grid */}
        <div className="grid gap-5 md:grid-cols-2">
          {/* Autonomous Multi-Agent Engineering Platform */}
          <article className="surface-card surface-card-interactive flex flex-col rounded-xl p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-500/10 text-blue-400">
                <FiGitBranch aria-hidden="true" size={19} />
              </span>
              <span className="font-mono text-xs text-slate-400">Local RTX 4090 &amp; Cloud Agents</span>
            </div>

            <h2 className="text-xl font-bold tracking-tight text-white">
              Autonomous Multi-Agent Engineering Platform
            </h2>

            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-300">
              <li>
                Designed a <strong className="font-semibold text-white">4-agent orchestration architecture</strong>{' '}
                coordinating local and cloud AI agents via MCP (stdio &amp; Streamable HTTP over Tailscale),
                GitHub-backed shared memory &amp; async task routing, coding-agent delegation, and desktop/browser
                automation with human-in-the-loop approval gates.
              </li>
              <li>
                Built local <strong className="font-semibold text-white">RTX 4090 inference &amp; LoRA fine-tuning</strong>{' '}
                pipelines (neural TTS/voice adaptation, Whisper alignment, vision-based automated QA, and conditional
                state monitors) with strict tool sandboxing and zero-cost local execution.
              </li>
            </ul>

            <div className="mt-auto flex flex-wrap gap-2 pt-5">
              {['MCP', 'Tailscale', 'Multi-Agent', 'RTX 4090', 'LoRA', 'Whisper', 'Neural TTS'].map((tag) => (
                <span key={tag} className="tech-chip">
                  {tag}
                </span>
              ))}
            </div>
          </article>

          {/* System-1 Decision-Model Serving */}
          <article className="surface-card surface-card-interactive flex flex-col rounded-xl p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-500/10 text-blue-400">
                <FiCpu aria-hidden="true" size={19} />
              </span>
              <span className="font-mono text-xs text-slate-400">RTX 4090 &amp; AWS g6e</span>
            </div>

            <div className="flex items-start justify-between gap-3">
              <h2 className="text-xl font-bold tracking-tight text-white">System-1 Decision-Model Serving</h2>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2.5">
              <div className="rounded-lg border border-slate-700/60 bg-slate-900/70 p-3 text-center">
                <div className="font-mono text-base font-semibold text-blue-400">1.1–2.2×</div>
                <div className="mt-0.5 text-[11px] text-slate-400">Inference Speed-Up</div>
              </div>
              <div className="rounded-lg border border-slate-700/60 bg-slate-900/70 p-3 text-center">
                <div className="font-mono text-base font-semibold text-white">−3.8 GiB</div>
                <div className="mt-0.5 text-[11px] text-slate-400">VRAM Saved (9B)</div>
              </div>
              <div className="rounded-lg border border-slate-700/60 bg-slate-900/70 p-3 text-center">
                <div className="font-mono text-base font-semibold text-white">31B</div>
                <div className="mt-0.5 text-[11px] text-slate-400">On Single 24 GB GPU</div>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Engineered System-1 decision-model serving speed-ups on a single 24 GB RTX 4090 and AWS{' '}
              <code className="font-mono text-xs text-slate-200">g6e</code>: achieved 1.1–2.2× faster inference
              (−3.8 GiB VRAM, probability-fidelity verified) on{' '}
              <strong className="font-semibold text-white">elephant-1 (9B)</strong> and served{' '}
              <strong className="font-semibold text-white">bison-1 (31B)</strong> entirely on-GPU.
            </p>

            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
              <div className="flex flex-wrap gap-2">
                {['System-1 Models', 'PyTorch', 'RTX 4090', 'AWS g6e'].map((tag) => (
                  <span key={tag} className="tech-chip">
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href="https://github.com/asafb2k/system_one_models_serving"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackOutboundClick('github', 'https://github.com/asafb2k/system_one_models_serving', 'projects_card')
                }
                className="inline-flex items-center gap-1 font-mono text-xs text-blue-400 transition-colors hover:text-blue-300"
              >
                GitHub
                <FiArrowUpRight aria-hidden="true" size={14} />
              </a>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};

export default Projects;
