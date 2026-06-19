import React, { useEffect, useRef } from 'react';
import { siteContent, services } from '../lib/siteContent';

const Services: React.FC = () => {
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
    <section id="services" ref={sectionRef} className="bg-background py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-16 max-w-3xl">
          <div className="text-xs uppercase tracking-wider text-text-muted font-medium mb-4">
            {siteContent.services.overline}
          </div>
          <h2
            className="font-serif text-4xl md:text-6xl font-semibold text-primary leading-tight mb-6"
            style={{ letterSpacing: '-0.02em', lineHeight: '1.1' }}
          >
            {siteContent.services.heading}
          </h2>
          <p className="text-lg md:text-xl text-text leading-relaxed">
            {siteContent.services.intro}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {services.map((service) => (
            <div
              key={service.id}
              data-reveal
              className="opacity-0 bg-surface rounded-none md:rounded-lg p-8 border border-border transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <h3 className="font-serif text-2xl md:text-3xl font-semibold text-primary mb-4 leading-tight">
                {service.title}
              </h3>
              <p className="text-base text-text leading-relaxed mb-6">
                {service.description}
              </p>
              <ul className="space-y-3">
                {service.offerings.map((offering, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-secondary mr-3 mt-1.5">•</span>
                    <span className="text-sm text-text leading-relaxed">{offering}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
