import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    title: 'Free scan',
    desc: 'We scan the reports on your property and tell you how many pages of logs and assays they hold.',
  },
  {
    title: 'Fixed quote',
    desc: 'You receive one price for the property before any work starts.',
  },
  {
    title: 'Compile and review',
    desc: 'We compile the reports into tables. Anything we could not confirm is flagged, and anything unclear becomes a question for you.',
  },
  {
    title: 'Delivery',
    desc: 'You receive the tables and check them against your own pages.',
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

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 md:py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="text-2xl md:text-3xl font-serif mb-12 text-center"
          >
            How it works
          </motion.h2>

          <motion.ol
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            className="list-none m-0 p-0"
          >
            {steps.map((step, i) => (
              <motion.li
                key={step.title}
                variants={item}
                className={`py-5 ${i < steps.length - 1 ? 'border-b border-border-light' : ''}`}
              >
                <span className="text-ink font-semibold font-sans text-base">
                  {step.title}
                </span>
                <span className="text-text-secondary ml-1">
                  {' '}{step.desc}
                </span>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
