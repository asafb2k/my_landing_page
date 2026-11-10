import React from 'react';
import { stats } from '../data/profile';

const Stats: React.FC = () => (
  <section aria-label="Highlights" className="border-y border-line bg-surface/50">
    <dl className="shell grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
      {stats.map((stat) => (
        <div key={stat.value} data-reveal className="flex flex-col gap-1 py-7 sm:px-8 sm:py-9 sm:first:pl-0">
          <dt className="max-w-[16rem] text-sm leading-snug text-muted">{stat.label}</dt>
          <dd className="order-first font-mono text-5xl font-medium tracking-tight text-accent">{stat.value}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default Stats;
