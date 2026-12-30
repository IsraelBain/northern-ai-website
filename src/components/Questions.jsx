import React from 'react';
import Section from './Section';

const questions = [
  {
    q: 'Who reads the reports?',
    a: 'Commercial AI software reads the pages and we run checks on the results. Errors can remain. Values our checks doubt are marked, and the page numbers let your geologist check any value.',
  },
  {
    q: 'Can we rely on the data?',
    a: 'It is unverified historical data that no Qualified Person has reviewed. It is not a resource estimate or a drilling recommendation. Your Qualified Person decides how to use it.',
  },
  {
    q: 'Which reports can you work from?',
    a: 'Ontario’s public assessment reports, typed or handwritten. If you hold your own files, tell us what they are before you send anything and we will agree how they are handled.',
  },
  {
    q: 'What format are the tables in?',
    a: 'CSV files and an Excel workbook, with separate collar, survey, assay and rock tables joined by the hole name.',
  },
  {
    q: 'Will you stake ground near us?',
    a: 'We do not stake around an active client, and we never use a client’s own files to stake ground.',
  },
  {
    q: 'How long does it take?',
    a: 'It depends on the pages. We give you a delivery date with the quote.',
  },
];

const Questions = () => (
  <Section id="questions" title="Common questions">
    <div className="border-t-2 border-ink">
      {questions.map(({ q, a }) => (
        <details key={q} className="group border-b border-border-light">
          <summary className="flex justify-between gap-6 py-4 cursor-pointer list-none text-ink font-semibold [&::-webkit-details-marker]:hidden">
            {q}
            <span aria-hidden="true" className="text-xl leading-7 font-normal group-open:rotate-45 transition-transform">
              +
            </span>
          </summary>
          <p className="pb-5 max-w-xl">{a}</p>
        </details>
      ))}
    </div>
  </Section>
);

export default Questions;
