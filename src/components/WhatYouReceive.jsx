import React from 'react';

const cards = [
  {
    title: 'Tables',
    desc: 'Collar, survey, assay and geology as CSV files.',
  },
  {
    title: 'Source page on every row',
    desc: 'Any value can be checked against the original scan.',
  },
  {
    title: 'Questions answered',
    desc: 'Every doubt the reports raised, reviewed by a geologist before delivery.',
  },
  {
    title: 'What could not be read',
    desc: 'A plain list, so nothing is silently missing.',
  },
];

const WhatYouReceive = () => {
  return (
    <section className="py-20 md:py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <p className="text-accent text-sm font-medium tracking-wide uppercase mb-4 text-center">
          Deliverables
        </p>
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-16 text-center">
          What you receive
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {cards.map((card) => (
            <div
              key={card.title}
              className="border border-white/[0.06] rounded-xl p-6 bg-white/[0.02]"
            >
              <h3 className="text-white font-semibold text-base mb-3">
                {card.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatYouReceive;
