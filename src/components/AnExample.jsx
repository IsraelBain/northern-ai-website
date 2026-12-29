import React from 'react';
import Section from './Section';
import { goToContact } from './goToContact';

const AnExample = () => (
  <Section id="example" title="A sample">
    <p className="mb-6 max-w-2xl">
      We can send you a sample made from a real Ontario report, with the report
      page, the table and the holes in 3D, and notes for your geologist.
    </p>
    <button onClick={() => goToContact('The sample')} className="button-light">
      Request the sample
    </button>
  </Section>
);

export default AnExample;
