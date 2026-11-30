import React from 'react';
import { motion } from 'framer-motion';

const items = [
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

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const WhatYouReceive = () => {
  return (
    <section className="py-20 md:py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="text-2xl md:text-3xl font-serif mb-12 text-center"
        >
          What you receive
        </motion.h2>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-16 max-w-3xl mx-auto"
        >
          {items.map((itm, i) => (
            <motion.div
              key={itm.title}
              variants={item}
              className={`py-5 ${i < items.length - 1 ? 'border-b border-border-light' : ''} ${i === items.length - 2 ? 'md:border-b' : ''}`}
            >
              <h3 className="text-ink font-semibold font-sans text-base mb-1">
                {itm.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {itm.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhatYouReceive;
