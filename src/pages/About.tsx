import React from 'react';
import { FiAward, FiBookOpen, FiDownload, FiShield } from 'react-icons/fi';
import { CV_DOWNLOAD_FILENAME, CV_PDF_PATH } from '../constants/cv';
import { trackCvDownload } from '../hooks/useTracking';

const skillGroups = [
  {
    category: 'AI & Agents',
    items: [
      'LLMs',
      'System-1 Models',
      'Multi-Agent Orchestration',
      'MCP (OAuth 2.1)',
      'Tool Calling',
      'RAG',
      'Evals',
      'LoRA',
    ],
  },
  {
    category: 'Languages',
    items: ['Python (expert, OOP)', 'C++', 'SQL'],
  },
  {
    category: 'ML & Vision',
    items: ['PyTorch', 'YOLO', '3D CNNs (X3D, 3D U-Net)', 'MMOCR', 'Whisper', 'Neural TTS'],
  },
  {
    category: 'Serving',
    items: ['NVIDIA Triton Inference Server', 'TensorRT', 'Docker', 'Kubernetes', 'AWS', 'GCP'],
  },
  {
    category: 'Engineering',
    items: ['Microservices', 'Kafka', 'Redis', 'PostgreSQL', 'Git & Git LFS', 'Pytest', 'Browser & Desktop Automation'],
  },
];

const About: React.FC = () => {
  return (
    <div className="page-enter mx-auto max-w-5xl px-6 py-12">
      <header className="mb-12 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">About</h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
          Background, education, technical stack, and engineering foundations.
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Left Column: Bio, Education, Military Service */}
        <div className="space-y-8 lg:col-span-6">
          <section className="surface-card rounded-xl p-6">
            <h2 className="text-xl font-bold text-white">Bio</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Machine Learning &amp; AI Engineer taking deep learning and agentic AI systems from data, fine-tuning,
              and evaluation to real-time production inference.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Built multi-model computer vision pipelines for live sports analytics at LSports; currently in the data
              infrastructure group at Rakuten Viber, while independently architecting production AI recommendation
              engines, MCP tool servers, System-1 serving optimizations, and multi-agent orchestration systems.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">Education</h2>

            <div className="surface-card rounded-xl p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-400">
                    <FiBookOpen aria-hidden="true" size={17} />
                  </span>
                  <div>
                    <h3 className="font-semibold text-white">M.Sc. in Computer Science</h3>
                    <p className="text-sm text-slate-300">The Open University of Israel</p>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-xs text-blue-400">2025 – Present</span>
              </div>
            </div>

            <div className="surface-card rounded-xl p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-400">
                    <FiAward aria-hidden="true" size={17} />
                  </span>
                  <div>
                    <h3 className="font-semibold text-white">B.Sc. in Software Engineering</h3>
                    <p className="text-sm text-slate-300">Data Science track · SCE College of Engineering</p>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-xs text-slate-400">2022</span>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">Military Service</h2>
            <div className="surface-card rounded-xl p-5">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-400">
                  <FiShield aria-hidden="true" size={17} />
                </span>
                <div>
                  <h3 className="font-semibold text-white">Staff Sergeant &amp; Combat Soldier, Givati Brigade</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    Full service. 300+ days of reserve duty since October 7, 2023.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <div>
            <a
              href={encodeURI(CV_PDF_PATH)}
              download={CV_DOWNLOAD_FILENAME}
              onClick={() => trackCvDownload('/about')}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:-translate-y-0.5 hover:bg-blue-400"
            >
              <FiDownload aria-hidden="true" size={16} />
              Download CV
            </a>
          </div>
        </div>

        {/* Right Column: 5 Clean Skills Categories */}
        <div className="space-y-4 lg:col-span-6">
          <h2 className="text-xl font-bold text-white">Skills</h2>
          {skillGroups.map((group) => (
            <section key={group.category} className="surface-card rounded-xl p-5">
              <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-blue-400">
                {group.category}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="tech-chip">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
