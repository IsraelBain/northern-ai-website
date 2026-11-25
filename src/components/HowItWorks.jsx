import React from 'react';

const steps = [
  {
    num: '01',
    title: 'Free scan',
    desc: 'We scan the reports on your property and tell you how many pages of logs and assays they hold.',
  },
  {
    num: '02',
    title: 'Fixed quote',
    desc: 'You receive one price for the property before any work starts.',
  },
  {
    num: '03',
    title: 'Compile and review',
    desc: 'We compile the reports into tables. Anything unclear becomes a question, and a geologist reviews those.',
  },
  {
    num: '04',
    title: 'Delivery',
    desc: 'You receive the tables and check them against your own pages.',
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 md:py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <p className="text-accent text-sm font-medium tracking-wide uppercase mb-4 text-center">
          How it works
        </p>
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-16 text-center">
          Four steps, nothing hidden
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div
              key={step.num}
              className="relative border border-white/[0.06] rounded-xl p-6 bg-white/[0.02] hover:border-accent/20 transition-colors"
            >
              <span className="text-zinc-500 text-xs font-mono font-bold tracking-widest">
                {step.num}
              </span>
              <h3 className="text-white font-semibold text-base mt-3 mb-3">
                {step.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
