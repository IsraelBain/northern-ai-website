import React from 'react';
import Section, { Rows } from './Section';

const steps = [
  {
    title: 'Free scan',
    desc: 'We go through the reports on your property and tell you how many pages of logs and assays they hold.',
  },
  {
    title: 'Fixed quote',
    desc: 'You receive one price before any work starts.',
  },
  {
    title: 'Compile and review',
    desc: 'We compile the reports. Anything we could not confirm is flagged, and anything unclear becomes a question for you.',
  },
  {
    title: 'Delivery',
    desc: 'Your geologist checks 50 assays of their choice against the report pages. If something is wrong, we fix it.',
  },
];

const HowItWorks = () => (
  <Section id="how-it-works" title="How it works">
    <Rows items={steps} />
  </Section>
);

export default HowItWorks;
