import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Demo from './components/Demo';
import TheProblem from './components/TheProblem';
import HowItWorks from './components/HowItWorks';
import WhatYouReceive from './components/WhatYouReceive';
import StartSmall from './components/StartSmall';
import Questions from './components/Questions';
import AnExample from './components/AnExample';
import WhereWeAre from './components/WhereWeAre';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

export const COMPANY_NAME = 'Northern AI';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <Hero />
        <Demo />
        <TheProblem />
        <HowItWorks />
        <WhatYouReceive />
        <AnExample />
        <StartSmall />
        <WhereWeAre />
        <Questions />
        <Team />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;
