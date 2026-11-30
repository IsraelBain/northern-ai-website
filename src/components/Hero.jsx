import React from 'react';
import { motion } from 'framer-motion';
import HeroAnimation from './HeroAnimation';

const fade = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.5, ease: 'easeOut' },
  }),
};

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const requestSample = () => {
    const select = document.getElementById('interest');
    if (select) {
      select.value = 'The sample';
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Text column */}
          <div className="max-w-xl">
            <motion.h1
              variants={fade}
              initial="hidden"
              animate="visible"
              custom={0}
              className="text-3xl sm:text-4xl md:text-5xl font-serif leading-[1.15] mb-6"
            >
              Old drill reports, compiled into tables you can check against the page
            </motion.h1>

            <motion.p
              variants={fade}
              initial="hidden"
              animate="visible"
              custom={1}
              className="text-text-secondary text-base md:text-lg leading-relaxed mb-3 max-w-prose"
            >
              We turn scanned drill logs into collar, survey and assay tables.
              Every row points back to its source page.
            </motion.p>

            <motion.p
              variants={fade}
              initial="hidden"
              animate="visible"
              custom={1.5}
              className="text-sm text-text-muted mb-8 max-w-prose"
            >
              All output is unverified historical data, for review by your own geologists.
            </motion.p>

            <motion.div
              variants={fade}
              initial="hidden"
              animate="visible"
              custom={2}
              className="flex flex-col sm:flex-row items-start gap-3 mb-5"
            >
              <button
                onClick={scrollToContact}
                className="px-7 py-3 bg-green hover:bg-green-dark text-white font-semibold rounded transition-colors text-sm"
              >
                Request a free scan
              </button>
              <button
                onClick={requestSample}
                className="px-7 py-3 border border-green text-green hover:bg-green hover:text-white font-medium rounded transition-colors text-sm"
              >
                Request the sample
              </button>
            </motion.div>

            <motion.p
              variants={fade}
              initial="hidden"
              animate="visible"
              custom={3}
              className="text-sm text-text-muted leading-relaxed max-w-md"
            >
              Tell us the property and we tell you how many pages of logs and
              assays its reports hold. No cost, no commitment.
            </motion.p>
          </div>

          {/* Animation column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6, ease: 'easeOut' }}
            className="lg:mt-2"
          >
            <HeroAnimation />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
