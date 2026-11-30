import React from 'react';
import { motion } from 'framer-motion';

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
    <section id="example" className="bg-tan-pale py-20 md:py-28 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="max-w-5xl mx-auto"
      >
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-serif mb-6">
            An example
          </h2>
          <p className="text-text-secondary leading-relaxed text-base md:text-lg mb-8">
            We can send you a two-page example showing one page of a 1984
            unverified historical drill log beside the rows compiled from it,
            with the full assay table for that report.
          </p>

          <button
            onClick={scrollToContact}
            className="px-7 py-3 border border-green text-green hover:bg-green hover:text-white font-medium rounded transition-colors text-sm"
          >
            Request the example
          </button>
        </div>
      </motion.div>
    </section>
  );
};

export default AnExample;
