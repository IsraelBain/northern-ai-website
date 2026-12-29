import React from 'react';
import HeroAnimation from './HeroAnimation';
import { goToContact } from './goToContact';

const Hero = () => (
  <section id="hero" className="pt-28 pb-14 md:pt-36 md:pb-20 px-6">
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[6fr_5fr] gap-12 lg:gap-16 items-center">
      <div>
        <h1 className="text-[2rem] sm:text-5xl lg:text-[3.25rem] leading-[1.06] mb-6">
          Old drill reports, compiled into tables and 3D
        </h1>
        <p className="text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
          We turn the old drill reports on your property into tables and a 3D
          view your geologists can work from. The full record names the report
          page behind every hole, survey, sample and rock row.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <button onClick={() => goToContact('Free scan')} className="button-dark">
            Request a free scan
          </button>
          <button onClick={() => goToContact('The sample')} className="button-light">
            Request the sample
          </button>
        </div>
        <p className="text-sm text-text-muted max-w-xl">
          Tell us the property and we tell you how many pages of logs and assays
          its reports hold. All output is unverified historical data, for review
          by your own geologists.
        </p>
      </div>
      <HeroAnimation />
    </div>
  </section>
);

export default Hero;
