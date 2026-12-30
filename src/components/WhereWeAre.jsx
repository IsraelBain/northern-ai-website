import React from 'react';
import Section, { Rows } from './Section';

const reasons = [
  {
    title: 'Checked against the page',
    desc: 'You get the page number, so you can check any value yourself.',
  },
  {
    title: 'Gaps reported',
    desc: 'When we find something we could not read or confirm, it goes on a list you receive.',
  },
  {
    title: 'Ontario, 1940s to present',
    desc: 'Our work so far covers typed and handwritten drill reports across Ontario. We have not published an accuracy figure yet, which is why you can start with one report and check it yourself.',
  },
];

const WhereWeAre = () => (
  <Section title="Why us">
    <p className="text-lg md:text-xl leading-relaxed text-ink mb-8">
      Canadian and Indigenous-owned. We tell you what we read, what we could not
      read, and what is not yet proven.
    </p>
    <Rows items={reasons} />
  </Section>
);

export default WhereWeAre;
