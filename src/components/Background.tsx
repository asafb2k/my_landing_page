import React from 'react';
import type { IconType } from 'react-icons';
import { FiAward, FiBookOpen, FiShield } from 'react-icons/fi';
import { education, service } from '../data/profile';
import Section from './Section';

type CardProps = {
  Icon: IconType;
  tag: string;
  title: string;
  detail: string;
};

const Card: React.FC<CardProps> = ({ Icon, tag, title, detail }) => (
  <li data-reveal className="rounded-xl border border-line bg-surface p-6">
    <div className="flex items-center justify-between gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
        <Icon aria-hidden="true" size={20} />
      </span>
      <span className="font-mono text-xs text-muted">{tag}</span>
    </div>
    <h3 className="mt-5 text-lg font-semibold leading-snug">{title}</h3>
    <p className="mt-1.5 text-sm leading-relaxed text-muted">{detail}</p>
  </li>
);

const Background: React.FC = () => (
  <Section id="background" index="04" title="Background">
    <ul className="grid gap-5 md:grid-cols-3">
      {education.map((item) => (
        <Card
          key={item.degree}
          Icon={item.current ? FiBookOpen : FiAward}
          tag={item.period}
          title={item.degree}
          detail={item.school}
        />
      ))}
      <Card Icon={FiShield} tag="Military service" title={service.title} detail={service.detail} />
    </ul>
  </Section>
);

export default Background;
