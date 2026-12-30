import React, { useState, useEffect } from 'react';
import Logo from './Logo';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`px-6 fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white ${
        isScrolled ? 'border-b border-border-light' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto py-4">
        <div className="flex items-center justify-between">
          <div
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => scrollTo('hero')}
          >
            <Logo className="h-8 w-auto" />
            <span className="text-base font-semibold text-ink tracking-tight font-sans">
              Northern AI
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollTo('demo')}
              className="text-text-secondary hover:text-ink transition-colors text-sm font-medium"
            >
              Demo
            </button>
            <button
              onClick={() => scrollTo('how-it-works')}
              className="text-text-secondary hover:text-ink transition-colors text-sm font-medium"
            >
              How it works
            </button>
            <button
              onClick={() => scrollTo('price')}
              className="text-text-secondary hover:text-ink transition-colors text-sm font-medium"
            >
              Price
            </button>
            <button
              onClick={() => scrollTo('team')}
              className="text-text-secondary hover:text-ink transition-colors text-sm font-medium"
            >
              Team
            </button>
            <button
              onClick={() => scrollTo('contact')}
              className="button-dark !px-5 !py-2"
            >
              Request a free scan
            </button>
          </div>

          <button
            className="md:hidden p-2 text-text-secondary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border-light pt-4 space-y-3">
            <button
              onClick={() => scrollTo('demo')}
              className="block w-full text-left py-2 text-text-secondary hover:text-ink transition-colors text-sm font-medium"
            >
              Demo
            </button>
            <button
              onClick={() => scrollTo('how-it-works')}
              className="block w-full text-left py-2 text-text-secondary hover:text-ink transition-colors text-sm font-medium"
            >
              How it works
            </button>
            <button
              onClick={() => scrollTo('price')}
              className="block w-full text-left py-2 text-text-secondary hover:text-ink transition-colors text-sm font-medium"
            >
              Price
            </button>
            <button
              onClick={() => scrollTo('team')}
              className="block w-full text-left py-2 text-text-secondary hover:text-ink transition-colors text-sm font-medium"
            >
              Team
            </button>
            <button
              onClick={() => scrollTo('contact')}
              className="block w-full text-center button-dark !px-5 !py-2"
            >
              Request a free scan
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
