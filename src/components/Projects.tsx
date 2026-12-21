import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { projects } from '../data/profile';
import ProjectArt from './ProjectArt';
import Section from './Section';

const Projects: React.FC = () => (
  <Section id="projects" index="01" title="AI Systems & Projects">
    <ul className="grid gap-5 md:grid-cols-2">
      {projects.map((project) => (
        <li
          key={project.title}
          data-reveal
          className={`group relative overflow-hidden rounded-xl border border-line bg-surface transition-transform hover:-translate-y-1 hover:border-accent/60 focus-within:border-accent/60 ${
            project.featured ? 'md:col-span-2 md:grid md:grid-cols-[1fr_1.25fr] md:items-center' : 'flex flex-col'
          }`}
        >
          <div
            className={`bg-ink/60 p-5 ${
              project.featured
                ? 'border-b border-line md:flex md:h-full md:items-center md:border-b-0 md:border-r md:p-8'
                : 'border-b border-line'
            }`}
          >
            <ProjectArt kind={project.art} />
          </div>
          <div className="flex flex-1 flex-col p-6">
            <p className="mb-2 font-mono text-xs text-accent">
              {project.featured ? `Featured · ${project.meta}` : project.meta}
            </p>
            <h3 className="flex items-center gap-1.5 text-xl font-semibold">
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors after:absolute after:inset-0 group-hover:text-accent"
                >
                  {project.title}
                </a>
              ) : (
                project.title
              )}
              {project.url && (
                <FiArrowUpRight
                  aria-hidden="true"
                  className="shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                />
              )}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">{project.description}</p>
            <p className="mt-auto pt-4 font-mono text-xs text-muted">{project.tags.join(' · ')}</p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
);

export default Projects;
