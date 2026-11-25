import React from 'react';

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const requestExample = () => {
    const select = document.getElementById('interest');
    if (select) {
      select.value = 'The example';
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28">
      {/* Subtle radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 0%, rgba(184,149,90,0.06), transparent 60%)',
        }}
      />

      <div className="relative max-w-5xl mx-auto px-6">
        <div className="max-w-3xl">
          <p className="text-zinc-500 text-sm font-medium tracking-wide uppercase mb-6">
            Historical drill data
          </p>

          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white leading-[1.1] mb-6"
            style={{ letterSpacing: '-0.03em' }}
          >
            Old drill reports, compiled into tables you can{' '}
            <span className="text-accent">check against the page.</span>
          </h1>

          <p className="text-lg md:text-xl text-subtle max-w-2xl leading-relaxed mb-10">
            We turn scanned drill logs into collar, survey, assay and geology
            tables. Every row points back to its source page.
          </p>

          <div className="flex flex-col sm:flex-row items-start gap-4 mb-6">
            <button
              onClick={scrollToContact}
              className="px-8 py-3.5 bg-accent hover:bg-accent-hover text-bg font-semibold rounded-full transition-all text-base hover:shadow-lg hover:shadow-accent/20"
            >
              Request a free scan
            </button>
            <button
              onClick={requestExample}
              className="px-8 py-3.5 border border-white/[0.12] hover:border-white/[0.24] text-white font-medium rounded-full transition-all text-base"
            >
              Request the example
            </button>
          </div>

          <p className="text-sm text-muted max-w-md leading-relaxed">
            Tell us the property and we tell you how many pages of logs and
            assays its reports hold. No cost, no commitment.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
