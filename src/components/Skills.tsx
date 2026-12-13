import React from 'react';
import type { IconType } from 'react-icons';
import { FiActivity, FiDatabase, FiLayers, FiShare2, FiTarget, FiType, FiVideo } from 'react-icons/fi';
import {
  SiAmazonwebservices,
  SiApachekafka,
  SiCplusplus,
  SiDocker,
  SiGitlfs,
  SiGooglecloud,
  SiKubernetes,
  SiNvidia,
  SiPytest,
  SiPython,
  SiPytorch,
  SiRedis,
} from 'react-icons/si';
import { skills } from '../data/profile';
import Section from './Section';

const icons: Record<string, IconType> = {
  Python: SiPython,
  'C++': SiCplusplus,
  SQL: FiDatabase,
  PyTorch: SiPytorch,
  YOLO: FiTarget,
  '3D CNNs': FiLayers,
  X3D: FiActivity,
  '3D U-Net': FiVideo,
  MMOCR: FiType,
  'NVIDIA Triton': SiNvidia,
  TensorRT: SiNvidia,
  Docker: SiDocker,
  Kubernetes: SiKubernetes,
  AWS: SiAmazonwebservices,
  GCP: SiGooglecloud,
  Microservices: FiShare2,
  Kafka: SiApachekafka,
  Redis: SiRedis,
  'Git & Git LFS': SiGitlfs,
  Pytest: SiPytest,
};

const Skills: React.FC = () => (
  <Section id="skills" index="03" title="Skills">
    <div className="grid gap-5 sm:grid-cols-2">
      {skills.map((row) => (
        <div key={row.group} data-reveal className="rounded-xl border border-line bg-surface p-6">
          <h3 className="label">{row.group}</h3>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {row.items.map((item) => {
              const Icon = icons[item];
              return (
                <li
                  key={item}
                  className="flex items-center gap-2 rounded-lg border border-line bg-ink/60 px-3 py-2 text-sm transition-colors hover:border-accent/60 hover:text-accent"
                >
                  {Icon && <Icon aria-hidden="true" size={16} className="shrink-0 text-accent" />}
                  {item}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  </Section>
);

export default Skills;
