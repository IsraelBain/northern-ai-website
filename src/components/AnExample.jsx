import React from 'react';

const AnExample = () => {
  const scrollToContact = () => {
    const select = document.getElementById('interest');
    if (select) {
      select.value = 'The example';
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="example" className="py-20 md:py-28 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
          An example
        </h2>
        <p className="text-subtle leading-relaxed text-base md:text-lg max-w-2xl mx-auto mb-10">
          We can send you a two-page example showing one page of a 1984 drill
          log beside the rows compiled from it, with the full assay table for
          that report.
        </p>

        <button
          onClick={scrollToContact}
          className="px-8 py-3.5 border border-white/[0.12] hover:border-white/[0.24] text-white font-medium rounded-full transition-all text-base inline-block"
        >
          Request the example
        </button>
      </div>
    </section>
  );
};

export default AnExample;
