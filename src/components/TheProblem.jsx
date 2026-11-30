import React from 'react';
import { motion } from 'framer-motion';

const TheProblem = () => {
  return (
    <section className="bg-tan-pale py-20 md:py-28 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="max-w-5xl mx-auto"
      >
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-serif mb-6">
            The problem
          </h2>
          <p className="text-text-secondary leading-relaxed text-base md:text-lg">
            Exploration companies inherit decades of unverified historical drill
            results that exist only as scanned reports. Getting them into a
            usable database is slow, manual work that pulls geologists away from
            geology.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default TheProblem;
