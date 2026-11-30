import React from 'react';
import { motion } from 'framer-motion';

const Demo = () => {
  return (
    <section id="demo" className="py-20 md:py-28 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="max-w-5xl mx-auto"
      >
        <div className="max-w-2xl mx-auto text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-serif mb-4">
            Interactive 3D demo
          </h2>
          <p className="text-text-secondary leading-relaxed text-base md:text-lg">
            Every hole, value and report page below is invented, and so is the
            ground. Turn the view, pick an element, and click a sample to see
            its report page.
          </p>
        </div>

        <div className="border-2 border-ink rounded-lg overflow-hidden">
          <iframe
            src="/demo/drill_demo.html?v=718a1b31"
            title="Interactive 3D demo with invented drilling"
            loading="lazy"
            sandbox="allow-scripts allow-same-origin"
            className="w-full h-[70vh] md:h-[80vh] block"
            style={{ border: 'none' }}
          />
        </div>

        <div className="mt-4 text-center space-y-2">
          <a
            href="/demo/drill_demo.html?v=718a1b31"
            className="text-sm text-green hover:text-green-dark transition-colors font-medium"
          >
            Open the demo in its own page
          </a>
          <p className="text-xs text-text-muted">
            If the demo does not load, open it in Chrome or Edge on a computer.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default Demo;
