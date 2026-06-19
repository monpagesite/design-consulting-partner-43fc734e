import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteContent, projects } from '../lib/siteContent';

const SelectedWork: React.FC = () => {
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
    <section id="work" ref={sectionRef} className="bg-surface py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-16">
          <div className="text-xs uppercase tracking-wider text-text-muted font-medium mb-4">
            {siteContent.work.overline}
          </div>
          <h2
            className="font-serif text-4xl md:text-6xl font-semibold text-primary leading-tight"
            style={{ letterSpacing: '-0.02em', lineHeight: '1.1' }}
          >
            {siteContent.work.heading}
          </h2>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {projects.map((project) => (
            <article
              key={project.id}
              data-reveal
              className="opacity-0 group cursor-pointer bg-background rounded-none md:rounded-lg overflow-hidden border border-border transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              {/* Project Image */}
              <div className="aspect-[4/3] bg-surface overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.client} — ${project.title}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Project Content */}
              <div className="p-6 md:p-8">
                <div className="text-xs uppercase tracking-wider text-secondary font-medium mb-2">
                  {project.client}
                </div>
                <h3 className="font-serif text-2xl md:text-3xl font-semibold text-primary mb-3 leading-tight">
                  {project.title}
                </h3>
                <p className="text-base text-text leading-relaxed mb-4">
                  {project.challenge}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-muted">{project.discipline}</span>
                  <ArrowUpRight
                    className="text-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    size={20}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SelectedWork;
