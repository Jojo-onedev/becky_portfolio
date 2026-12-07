import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { CornerBracketCard } from './MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.service-card-item', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="border-t border-zinc-100 bg-zinc-50/60 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#D99B00]">What We Offer</p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Design Disciplines &amp; Creative Capabilities
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-600">
            Every engagement is tailored from initial concept sketches to print-ready or
            digital-ready deliverables.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <div key={service.title} className="service-card-item h-full">
              <CornerBracketCard className="h-full">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-semibold text-[#D99B00] tabular-nums">
                      {service.number}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectService(service.title)}
                      aria-label={`Inquire about ${service.title}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-900 transition-colors hover:text-[#D99B00]"
                    >
                      <span>Inquire</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-zinc-900">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-zinc-100 pt-4 text-xs font-medium text-zinc-500">
                  {service.deliverables.join(' · ')}
                </div>
              </CornerBracketCard>
            </div>
          ))}

          {/* Teaching & AI Creative Tools Mentorship Card */}
          <div className="service-card-item h-full">
            <CornerBracketCard className="h-full bg-[#F2B705]/6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-semibold text-[#D99B00] tabular-nums">
                    06.
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectService('Design & AI Creative Mentorship')}
                    aria-label="Book Design & AI Creative Mentorship"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-900 transition-colors hover:text-[#D99B00]"
                  >
                    <span>Book Session</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-zinc-900">
                  Design &amp; AI Creative Training
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                  Hands-on coaching in graphic design fundamentals and practical AI workflows for
                  image creation, visual storytelling, and video production.
                </p>
              </div>

              <div className="mt-6 border-t border-zinc-200/80 pt-4 text-xs font-medium text-zinc-600">
                1-on-1 Coaching · AI Image Workflows · Video Production
              </div>
            </CornerBracketCard>
          </div>
        </div>
      </div>
    </section>
  );
}
