import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Compass, Layers, Sparkles } from 'lucide-react';
import { DESIGN_PILLARS } from '../data/portfolioData';
import { CornerBracketCard } from './MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

const PILLAR_ICONS = [Layers, Sparkles, Compass];

export function DesignPillarsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.pillar-card-item', {
        y: 32,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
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
    <section ref={sectionRef} id="pillars" className="bg-white py-16 lg:py-22">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            className="font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            3 Reasons Brands Choose Becky Digital Creations
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
            Every design system combines clear visual strategy, crisp craftsmanship, and
            production-ready execution.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {DESIGN_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx] || Layers;
            return (
              <div key={pillar.id} className="pillar-card-item h-full">
                <CornerBracketCard className="h-full">
                  <div>
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0D0D10] text-[#F2B705] shadow-sm">
                      <Icon className="h-5 w-5" />
                    </div>

                    <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-zinc-900">
                      {pillar.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                      {pillar.description}
                    </p>
                  </div>

                  <a
                    href={pillar.targetSection}
                    className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-zinc-900 transition-colors hover:text-[#D99B00]"
                  >
                    <span>{pillar.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                  </a>
                </CornerBracketCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
