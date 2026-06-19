import React, { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

const HeroSection: React.FC = () => {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = contentRef.current?.querySelectorAll('[data-animate]');
    if (elements) {
      elements.forEach((el, index) => {
        setTimeout(() => {
          el.classList.add('animate-fadeInUp');
        }, index * 100);
      });
    }
  }, []);

  const handleCtaClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="hero" className="relative bg-background">
      {/* Decorative element */}
      <div className="absolute left-0 top-32 w-px h-32 bg-border hidden md:block" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 pt-32 pb-24 md:pt-40 md:pb-32">
        <div ref={contentRef} className="max-w-5xl">
          {/* Overline */}
          <div data-animate className="opacity-0 mb-6">
            <span className="text-xs uppercase tracking-wider text-text-muted font-medium">
              {siteContent.hero.overline}
            </span>
          </div>

          {/* Headline */}
          <h1
            data-animate
            className="opacity-0 font-serif text-6xl md:text-8xl font-semibold text-primary leading-none tracking-tight mb-8"
            style={{ letterSpacing: '-0.03em', lineHeight: '0.95' }}
          >
            {siteContent.hero.headline}
          </h1>

          {/* Subtext */}
          <p
            data-animate
            className="opacity-0 text-lg md:text-xl text-text leading-relaxed max-w-3xl"
            style={{ lineHeight: '1.7' }}
          >
            {siteContent.hero.subtext}
          </p>

          {/* Credibility badge */}
          <div data-animate className="opacity-0 mt-6">
            <span className="inline-block text-sm text-text-muted bg-surface px-4 py-2 rounded-full">
              {siteContent.hero.credibility}
            </span>
          </div>

          {/* CTA Buttons */}
          <div data-animate className="opacity-0 flex flex-col sm:flex-row gap-4 mt-12">
            <a
              href="#work"
              onClick={(e) => handleCtaClick(e, '#work')}
              className="inline-flex items-center justify-center bg-secondary text-white px-8 py-4 rounded-full text-base font-medium hover:bg-accent hover:scale-105 transition-all duration-300"
            >
              {siteContent.hero.primaryCta}
            </a>
            <a
              href="#contact"
              onClick={(e) => handleCtaClick(e, '#contact')}
              className="inline-flex items-center justify-center border-2 border-secondary text-secondary px-8 py-4 rounded-full text-base font-medium hover:bg-secondary hover:text-white transition-all duration-300"
            >
              {siteContent.hero.secondaryCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
