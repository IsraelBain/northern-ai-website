import React from 'react';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="py-10 px-6 border-t border-border-light">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center space-x-3">
            <Logo className="h-6 w-6" />
            <span className="text-sm text-ink font-medium font-sans">
              Northern AI
            </span>
          </div>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-0">
            <span className="text-sm text-ink font-medium">
              Indigenous-owned and operated
            </span>
            <span className="hidden md:inline text-text-muted mx-3">|</span>
            <a
              href="mailto:systemsnorthernai@gmail.com"
              className="text-sm text-text-muted hover:text-green transition-colors"
            >
              systemsnorthernai@gmail.com
            </a>
            <span className="hidden md:inline text-text-muted mx-3">|</span>
            <span className="text-sm text-text-muted">
              Halifax, Nova Scotia
            </span>
          </div>
        </div>
        <p className="text-xs text-text-muted mt-4">Northern AI Mining Inc.</p>
      </div>
    </footer>
  );
};

export default Footer;
