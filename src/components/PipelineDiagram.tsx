import React from 'react';
import type { IconType } from 'react-icons';
import { FiActivity, FiBarChart2, FiBox, FiCpu, FiTarget, FiType, FiVideo } from 'react-icons/fi';
import type { Pipeline } from '../data/profile';

const modelIcons: Record<string, IconType> = {
  objects: FiBox,
  text: FiType,
  events: FiActivity,
  'ground hits': FiTarget,
};

/** Dashed connector: horizontal on wide screens, vertical when the diagram stacks. */
const Connector: React.FC = () => (
  <span aria-hidden="true" className="flex items-center justify-center">
    <span className="flow-y h-7 md:hidden" />
    <span className="flow-x hidden w-full md:block" />
  </span>
);

const EndNode: React.FC<{ Icon: IconType; text: string; accent?: boolean }> = ({ Icon, text, accent }) => (
  <div
    className={`flex items-center justify-center gap-2.5 rounded-lg border px-4 py-3 text-sm font-medium md:flex-col md:px-5 md:py-5 md:text-center ${
      accent ? 'border-accent/60 bg-accent/10 text-accent' : 'border-line bg-surface'
    }`}
  >
    <Icon aria-hidden="true" size={20} />
    {text}
  </div>
);

/** Input, the models it runs through, and the output, drawn as one flow. */
const PipelineDiagram: React.FC<{ pipeline: Pipeline }> = ({ pipeline }) => (
  <figure className="mt-6">
    <div className="grid md:grid-cols-[auto_2.5rem_1fr_2.5rem_auto] md:items-center">
      <EndNode Icon={FiVideo} text={pipeline.input} />
      <Connector />
      <ul className="grid grid-cols-2 gap-2 rounded-lg border border-dashed border-line p-2 lg:grid-cols-4">
        {pipeline.models.map((model) => {
          const Icon = modelIcons[model.does] ?? FiCpu;
          return (
            <li key={model.name} className="rounded-md bg-surface px-3 py-3 text-center">
              <Icon aria-hidden="true" size={18} className="mx-auto text-accent" />
              <p className="mt-2 font-mono text-sm">{model.name}</p>
              <p className="text-xs text-muted">{model.does}</p>
            </li>
          );
        })}
      </ul>
      <Connector />
      <EndNode Icon={FiBarChart2} text={pipeline.output} accent />
    </div>
    <figcaption className="mt-3 flex items-center justify-center gap-2 font-mono text-xs text-muted">
      <FiCpu aria-hidden="true" className="shrink-0 text-accent" />
      {pipeline.runtime}
    </figcaption>
  </figure>
);

export default PipelineDiagram;
