import React from 'react';
import Section from './Section';
import { goToContact } from './goToContact';

const AnExample = () => (
  <Section id="example" title="See an example">
    <p className="mb-6 max-w-2xl">
      Download the tables behind the 3D demo above to see how we lay them out.
      They are invented, like the demo. We can also send you a sample made from
      a real Ontario report.
    </p>
    <div className="flex flex-col sm:flex-row gap-3">
      <a href="/Northern_AI_example_tables.xlsx" download className="button-dark text-center">
        Download the example tables
      </a>
      <button onClick={() => goToContact('The sample')} className="button-light">
        Request the sample
      </button>
    </div>
  </Section>
);

export default AnExample;
