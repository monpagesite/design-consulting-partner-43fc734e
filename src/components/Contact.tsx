import React, { useEffect, useRef } from 'react';
import { Mail, Calendar, Linkedin } from 'lucide-react';
import { siteContent, contactMethods } from '../lib/siteContent';

const Contact: React.FC = () => {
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

  const getIcon = (method: string) => {
    if (method === 'Email') return <Mail size={24} />;
    if (method === 'Schedule a call') return <Calendar size={24} />;
    if (method === 'LinkedIn') return <Linkedin size={24} />;
    return null;
  };

  return (
    <section id="contact" ref={sectionRef} className="bg-background py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-16 max-w-3xl mx-auto text-center">
          <div className="text-xs uppercase tracking-wider text-text-muted font-medium mb-4">
            {siteContent.contact.overline}
          </div>
          <h2
            className="font-serif text-4xl md:text-6xl font-semibold text-primary leading-tight mb-6"
            style={{ letterSpacing: '-0.02em', lineHeight: '1.1' }}
          >
            {siteContent.contact.heading}
          </h2>
          <p className="text-lg md:text-xl text-text leading-relaxed">
            {siteContent.contact.intro}
          </p>
        </div>

        {/* Contact Methods */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {contactMethods.map((contact) => (
            <a
              key={contact.id}
              href={contact.href}
              data-reveal
              className="opacity-0 group bg-surface rounded-none md:rounded-lg p-8 border border-border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-secondary"
            >
              <div className="flex flex-col items-center text-center">
                {/* Icon */}
                <div className="w-14 h-14 flex items-center justify-center rounded-full bg-background text-secondary mb-4 group-hover:bg-secondary group-hover:text-white transition-all duration-300">
                  {getIcon(contact.method)}
                </div>

                {/* Method */}
                <h3 className="font-serif text-xl font-semibold text-primary mb-2">
                  {contact.method}
                </h3>

                {/* Value */}
                <p className="text-base text-secondary font-medium mb-3">
                  {contact.value}
                </p>

                {/* Description */}
                <p className="text-sm text-text-muted leading-relaxed">
                  {contact.description}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* Additional CTA */}
        <div data-reveal className="opacity-0 text-center mt-16">
          <a
            href={`mailto:${siteContent.contact.placeholder.email}`}
            className="inline-flex items-center justify-center bg-secondary text-white px-10 py-4 rounded-full text-base font-medium hover:bg-accent hover:scale-105 transition-all duration-300"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
