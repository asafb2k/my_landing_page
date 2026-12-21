import React from 'react';
import { FiCloud, FiCpu, FiDatabase, FiLayers, FiTarget } from 'react-icons/fi';

const lsportsCards = [
  {
    Icon: FiLayers,
    title: 'Real-Time Tennis Data Extractor',
    description:
      'Developed on the computer vision team: 10+ deep learning models (YOLO, MMOCR, X3D) trained in PyTorch, turning live match video into structured match and player statistics.',
    tags: ['PyTorch', 'YOLO', 'MMOCR', 'X3D'],
  },
  {
    Icon: FiTarget,
    title: '3D U-Net Ball Ground-Hit Detector',
    description:
      'Built a 3D U-Net ball ground-hit detector end to end, from data labeling and model training through evaluation and production deployment.',
    tags: ['3D U-Net', '3D CNNs', 'Video Analytics'],
  },
  {
    Icon: FiCpu,
    title: 'Triton & TensorRT Inference Pipeline',
    description:
      'Deployed the multi-model inference pipeline on NVIDIA Triton Inference Server with TensorRT, orchestrating parallel and chained models for low-latency real-time video inference.',
    tags: ['NVIDIA Triton', 'TensorRT', 'Low-Latency'],
  },
  {
    Icon: FiCloud,
    title: 'Cloud & MLOps Infrastructure',
    description:
      'Shipped scalable microservices to Kubernetes on AWS and GCP using Docker, Kafka, and Redis; built training, annotation, and evaluation automation versioned with Git LFS and tested with Pytest.',
    tags: ['Kubernetes', 'AWS & GCP', 'Docker', 'Kafka', 'Redis', 'Git LFS', 'Pytest'],
  },
];

const Work: React.FC = () => {
  return (
    <div className="page-enter mx-auto max-w-5xl px-6 py-9">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Work Experience</h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
          Production data infrastructure, real-time multi-model deep learning pipelines, and cloud-scale ML systems.
        </p>
      </header>

      {/* Rakuten Viber */}
      <section aria-labelledby="rakuten-viber-heading" className="mb-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center rounded-lg border border-slate-700/70 bg-white/[0.04] px-3.5 py-2">
              <img
                src={`${import.meta.env.BASE_URL}logos/rakuten-viber.svg`}
                alt="Rakuten Viber"
                className="h-5 w-auto object-contain"
              />
            </div>
            <div>
              <h2 id="rakuten-viber-heading" className="text-2xl font-bold tracking-tight text-white">
                Rakuten Viber
              </h2>
              <p className="text-sm font-medium text-blue-400">Machine Learning Engineer</p>
            </div>
          </div>
          <span className="rounded-md border border-slate-700/70 bg-slate-900/70 px-3 py-1 font-mono text-xs text-slate-300">
            2026 – Present · Tel Aviv, Israel
          </span>
        </div>

        <article className="surface-card surface-card-interactive rounded-xl p-5">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-400">
              <FiDatabase aria-hidden="true" size={20} />
            </span>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-white">Data Infrastructure &amp; Production ML Workflows</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Part of the data infrastructure group, supporting data scientists with reliable, scalable production ML
                workflows and resilient engineering foundations.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {['Data Infrastructure', 'Production ML Workflows', 'Scalable Pipelines'].map((tag) => (
                  <span key={tag} className="tech-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </article>
      </section>

      <div className="my-7 border-t border-slate-800/80" />

      {/* LSports */}
      <section aria-labelledby="lsports-heading">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center rounded-lg border border-slate-700/70 bg-white/[0.04] px-3.5 py-2">
              <img
                src={`${import.meta.env.BASE_URL}logos/lsports.svg`}
                alt="LSports"
                className="h-5 w-auto object-contain"
              />
            </div>
            <div>
              <h2 id="lsports-heading" className="text-2xl font-bold tracking-tight text-white">
                LSports
              </h2>
              <p className="text-sm font-medium text-blue-400">Machine Learning Engineer</p>
            </div>
          </div>
          <span className="rounded-md border border-slate-700/70 bg-slate-900/70 px-3 py-1 font-mono text-xs text-slate-300">
            2021 – 2026 · Ashkelon, Israel
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {lsportsCards.map(({ Icon, title, description, tags }) => (
            <article key={title} className="surface-card surface-card-interactive flex flex-col rounded-xl p-5">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-400">
                  <Icon aria-hidden="true" size={20} />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{description}</p>
                </div>
              </div>
              <div className="mt-auto flex flex-wrap gap-2 pt-5">
                {tags.map((tag) => (
                  <span key={tag} className="tech-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Work;
