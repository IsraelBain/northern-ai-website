import React from 'react';

const Section = ({ id, title, wide = false, children }) => (
  <section id={id} className="px-6 scroll-mt-16">
    <div className="max-w-6xl mx-auto border-t border-border-light py-14 md:py-20">
      <div className={wide ? '' : 'md:grid md:grid-cols-[1fr_2fr] md:gap-12'}>
        <h2 className="text-2xl md:text-[1.75rem] leading-tight mb-6">{title}</h2>
        <div>{children}</div>
      </div>
    </div>
  </section>
);

export const Rows = ({ items }) => (
  <dl className="border-t-2 border-ink">
    {items.map(({ title, desc }) => (
      <div key={title} className="py-4 border-b border-border-light sm:grid sm:grid-cols-[2fr_3fr] sm:gap-8">
        <dt className="text-ink font-semibold">{title}</dt>
        <dd>{desc}</dd>
      </div>
    ))}
  </dl>
);

export default Section;
