import React from 'react';
import Section, { Rows } from './Section';
import { goToContact } from './goToContact';

const items = [
  { title: 'One report', desc: 'C$2,500 for one public Ontario drill report of up to 200 pages.' },
  { title: 'Payment', desc: 'Half to start, and half when you accept the work.' },
  { title: 'If you go on', desc: 'The C$2,500 comes off the price of the full property when you order it within 90 days.' },
  { title: 'Full property', desc: 'A fixed price by the number of holes, from C$12,000. That covers up to 3,500 pages of reports. Larger properties are quoted.' },
];

const StartSmall = () => (
  <Section id="price" title="Start with one report">
    <Rows items={items} />
    <p className="text-sm text-text-muted mt-4 mb-6">Any tax is extra.</p>
    <button onClick={() => goToContact('One report')} className="button-dark">
      Ask about one report
    </button>
  </Section>
);

export default StartSmall;
