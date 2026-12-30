import React from 'react';
import Section, { Rows } from './Section';

const items = [
  { title: 'Drill tables', desc: 'Collar, survey, assay and rock tables, as CSV files and in Excel.' },
  { title: '3D view', desc: 'The holes with their rock and grades. It opens in any browser.' },
  { title: 'Best intervals', desc: 'The best gold intervals the reports hold.' },
  { title: 'Core with no sample', desc: 'Logged core that has no sample in the reports.' },
  { title: 'Open questions', desc: 'Where we noticed the reports contradict themselves or leave something out, and pages we could not read.' },
  { title: 'Full record', desc: 'The report page behind every row, so any value can be checked.' },
];

const WhatYouReceive = () => (
  <Section id="what-you-receive" title="What you receive">
    <Rows items={items} />
  </Section>
);

export default WhatYouReceive;
