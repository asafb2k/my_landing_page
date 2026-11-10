import React from 'react';

type SectionProps = {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
};

/** A numbered page section with a large heading. */
const Section: React.FC<SectionProps> = ({ id, index, title, children }) => (
  <section id={id} className="shell py-14 md:py-20">
    <header data-reveal className="mb-10 flex items-baseline gap-4 md:mb-12">
      <span aria-hidden="true" className="font-mono text-sm text-accent">
        {index}
      </span>
      <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
      <span aria-hidden="true" className="h-px flex-1 self-center bg-line" />
    </header>
    {children}
  </section>
);

export default Section;
