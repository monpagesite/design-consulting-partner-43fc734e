import React, { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

const Approach: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('[data-reveal]');
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add('animate-fadeInUp');
              }, index * 80);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="approach" ref={sectionRef} className="bg-surface py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-16 max-w-3xl">
          <div className="text-xs uppercase tracking-wider text-text-muted font-medium mb-4">
            {siteContent.approach.overline}
          </div>
          <h2
            className="font-serif text-4xl md:text-6xl font-semibold text-primary leading-tight"
            style={{ letterSpacing: '-0.02em', lineHeight: '1.1' }}
          >
            {siteContent.approach.heading}
          </h2>
        </div>

        {/* Philosophy Cards */}
        <div className="space-y-8">
          {siteContent.approach.philosophy.map((item, index) => (
            <div
              key={item.id}
              data-reveal
              className="opacity-0 bg-background rounded-none md:rounded-lg border border-border overflow-hidden transition-all duration-300 hover:shadow-lg"
            >
              <div className="p-8 md:p-12">
                <div className="flex items-start">
                  {/* Number */}
                  <span className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-surface text-secondary font-serif text-xl font-semibold mr-6">
                    {index + 1}
                  </span>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="font-serif text-2xl md:text-3xl font-semibold text-primary mb-4 leading-tight">
                      {item.principle}
                    </h3>
                    <p className="text-base md:text-lg text-text leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Approach;
