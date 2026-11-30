import React from 'react';
import { motion } from 'framer-motion';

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

const WhereWeAre = () => {
  return (
    <section className="py-20 md:py-28 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="max-w-5xl mx-auto"
      >
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-serif mb-6">
            Why us
          </h2>
          <p className="text-text-secondary leading-relaxed text-base md:text-lg">
            We are an Indigenous-owned Canadian company. We are mining people,
            not a tech company learning the industry. We tell you what we read,
            what we could not read, and what is not yet proven.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="max-w-2xl mx-auto"
        >
          <motion.div variants={item} className="py-5 border-b border-border-light">
            <span className="text-ink font-semibold font-sans text-base">
              Every row traced to its source
            </span>
            <span className="text-text-secondary ml-1">
              {' '}You get the page number so you can check any value yourself.
            </span>
          </motion.div>
          <motion.div variants={item} className="py-5 border-b border-border-light">
            <span className="text-ink font-semibold font-sans text-base">
              Gaps reported, not hidden
            </span>
            <span className="text-text-secondary ml-1">
              {' '}If something could not be read, it goes on the list. Nothing is silently dropped.
            </span>
          </motion.div>
          <motion.div variants={item} className="py-5">
            <span className="text-ink font-semibold font-sans text-base">
              Ontario focus, 1940s to present
            </span>
            <span className="text-text-secondary ml-1">
              {' '}Our work so far covers typed and handwritten drill reports across Ontario.
              We have not published an accuracy figure yet, so a first project is one
              property that you can verify yourself.
            </span>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default WhereWeAre;
