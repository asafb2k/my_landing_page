import React from 'react';
import { experience } from '../data/profile';
import PipelineDiagram from './PipelineDiagram';
import Section from './Section';

const Experience: React.FC = () => (
  <Section id="experience" index="02" title="Experience">
    <ol className="relative ml-1.5 space-y-14 border-l border-line pl-7 sm:pl-10">
      {experience.map((job) => (
        <li key={job.company} data-reveal className="relative">
          <span
            aria-hidden="true"
            className={`absolute top-2 h-3 w-3 -translate-x-1/2 rounded-full ring-4 ring-ink -left-7 sm:-left-10 ${
              job.current ? 'bg-accent' : 'border border-muted bg-ink'
            }`}
          />
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="text-2xl font-semibold tracking-tight">{job.company}</h3>
            <p className="font-mono text-sm text-muted">
              {job.period} · {job.place}
            </p>
          </div>
          <p className="mt-1 text-accent">{job.role}</p>

          {job.pipeline && <PipelineDiagram pipeline={job.pipeline} />}

          <ul className="mt-6 space-y-2 text-muted">
            {job.points.map((point) => (
              <li key={point} className="relative pl-5 leading-relaxed">
                <span aria-hidden="true" className="absolute left-0 top-[0.7em] h-1 w-1 rounded-full bg-accent" />
                {point}
              </li>
            ))}
          </ul>

          {job.stack.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {job.stack.map((tool) => (
                <li key={tool} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
                  {tool}
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  </Section>
);

export default Experience;
