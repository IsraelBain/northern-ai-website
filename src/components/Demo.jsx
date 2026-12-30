import React from 'react';
import Section from './Section';

const DEMO = '/demo/drill_demo.html?v=rocks1';

const Demo = () => (
  <Section id="demo" title="The 3D view" wide>
    <p className="max-w-2xl mb-6">
      Turn it, see the rock and the gold, and click a sample to see its report page. Every
      hole, value and report page in this demo is invented, and so is the ground.
    </p>
    <div className="border border-border">
      <iframe
        src={DEMO}
        title="Interactive 3D demo with invented drilling"
        loading="lazy"
        className="w-full h-[70vh] md:h-[80vh] block border-0"
      />
    </div>
    <p className="mt-3 text-sm text-text-muted">
      <a href={DEMO} className="text-ink underline underline-offset-4 hover:text-green">
        Open the demo in its own page
      </a>
      . If it does not load, try Chrome or Edge on a computer.
    </p>
  </Section>
);

export default Demo;
