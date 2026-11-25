import React from 'react';

const TheProblem = () => {
  return (
    <section className="py-20 md:py-28 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="border border-accent/20 rounded-2xl p-8 md:p-12 bg-accent/[0.03]">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
            The problem
          </h2>
          <p className="text-subtle leading-relaxed text-base md:text-lg">
            Exploration companies inherit decades of drill results that exist
            only as scanned reports. Getting them into a usable database is slow,
            manual work that pulls geologists away from geology.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TheProblem;
