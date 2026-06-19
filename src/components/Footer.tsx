import React from 'react';
import { siteContent } from '../lib/siteContent';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface border-t border-border py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Wordmark & Tagline */}
          <div className="text-center md:text-left">
            <div className="font-serif text-2xl font-semibold text-primary mb-2">
              {siteContent.footer.wordmark}
            </div>
            <p className="text-sm text-text-muted max-w-xs">
              {siteContent.footer.tagline}
            </p>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-wrap justify-center gap-6 md:gap-8">
            {siteContent.header.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-text hover:text-secondary transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-text-muted">
            © {currentYear} {siteContent.footer.wordmark}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
