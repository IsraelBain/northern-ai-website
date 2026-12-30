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
    desc: 'AI software reads the pages and we run checks on the results. Values the checks doubt are marked, and unclear ones become questions for you.',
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
