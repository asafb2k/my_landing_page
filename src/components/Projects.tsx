import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { projects } from '../data/profile';
import ProjectArt from './ProjectArt';
import Section from './Section';

const Projects: React.FC = () => (
  <Section id="projects" index="02" title="Projects">
    <ul className="grid gap-5 sm:grid-cols-2">
      {projects.map((project) => (
        <li
          key={project.title}
          data-reveal
          className={`group relative overflow-hidden rounded-xl border border-line bg-surface hover:-translate-y-1 hover:border-accent/60 ${
            project.featured ? 'sm:col-span-2 sm:grid sm:grid-cols-2 sm:items-center' : ''
          }`}
        >
          <div className={`bg-ink/60 p-5 ${project.featured ? 'sm:h-full sm:border-r sm:border-line sm:p-8' : 'border-b border-line'}`}>
            <ProjectArt kind={project.art} />
          </div>
          <div className="p-6">
            {project.featured && <p className="mb-2 font-mono text-xs text-accent">Featured</p>}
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
                  className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                />
              )}
            </h3>
            <p className="mt-2 leading-relaxed text-muted">{project.description}</p>
            <p className="mt-4 font-mono text-xs text-muted/80">{project.tags.join(' · ')}</p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
);

export default Projects;
