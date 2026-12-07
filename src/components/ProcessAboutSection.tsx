import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CREATIVE_PROCESS,
  DESIGNER_PROFILE,
  PROCESS_METRICS,
  SOFTWARE_SKILLS,
} from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface ProcessAboutSectionProps {
  onOpenInquiry: () => void;
}

export function ProcessAboutSection({ onOpenInquiry }: ProcessAboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [portraitError, setPortraitError] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.process-col-left', {
        x: -28,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.process-grid',
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('.process-arch-frame', {
        scale: 0.9,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.process-grid',
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('.process-col-right', {
        x: 28,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.process-grid',
          start: 'top 78%',
          once: true,
        },
      });

      document.querySelectorAll<HTMLElement>('.process-counter').forEach((el) => {
        const target = Number(el.dataset.target || '0');
        const suffix = el.dataset.suffix || '';
        const counterObj = { val: 0 };
        gsap.to(counterObj, {
          val: target,
          duration: 1.35,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.process-grid',
            start: 'top 75%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(counterObj.val)}${suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="border-t border-zinc-100 bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            className="font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Follow These 3 Simple Steps to Launch Your Brand
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
            A structured, transparent collaboration from discovery to final vector files.
          </p>
        </div>

        {/* 3-Column Signature Layout: Steps / Arched Portrait / Stacked Metrics */}
        <div className="process-grid mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: 3 Interactive Process Steps */}
          <div className="process-col-left space-y-2 lg:col-span-4">
            {CREATIVE_PROCESS.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`group flex w-full items-start justify-between gap-4 border-b border-zinc-200 py-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 ${
                    idx === 0 ? 'border-t' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-baseline gap-2.5">
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums ${
                          isActive ? 'text-[#D99B00]' : 'text-zinc-400'
                        }`}
                      >
                        {step.number}
                      </span>
                      <h3
                        className={`font-display text-lg font-bold transition-colors ${
                          isActive ? 'text-zinc-950' : 'text-zinc-800 group-hover:text-zinc-950'
                        }`}
                      >
                        {step.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                      {step.description}
                    </p>
                  </div>

                  <span
                    className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                      isActive
                        ? 'bg-[#F2B705] text-zinc-950'
                        : 'bg-[#0D0D10] text-white group-hover:bg-[#F2B705] group-hover:text-zinc-950'
                    }`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>
              );
            })}

            <div className="pt-4">
              <button
                type="button"
                onClick={onOpenInquiry}
                className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-900 transition-colors hover:text-[#D99B00]"
              >
                <span>Start Step 01 with a Project Brief</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Center Column: Signature Arched / Oval Portrait Ring in Obsidian */}
          <div className="process-arch-frame flex justify-center lg:col-span-5">
            <div className="relative flex w-full max-w-[330px] items-center justify-center rounded-full border border-zinc-300/90 p-3.5">
              <div className="aspect-[3/4] w-full overflow-hidden rounded-full bg-[#0D0D10] shadow-lg">
                {portraitError ? (
                  <div className="flex h-full w-full items-center justify-center p-6 text-center">
                    <span className="font-display text-xl font-bold text-white">
                      {DESIGNER_PROFILE.studioName}
                    </span>
                  </div>
                ) : (
                  <img
                    src={DESIGNER_PROFILE.processPortrait}
                    alt="Portrait studio de Nwaoha Becky"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Right Column: 4 Stacked Bold Metrics */}
          <div className="process-col-right grid grid-cols-2 gap-6 sm:grid-cols-4 lg:col-span-3 lg:grid-cols-1 lg:gap-7 lg:text-right">
            {PROCESS_METRICS.map((metric) => (
              <div key={metric.label} className="border-b border-zinc-200/80 pb-4 last:border-b-0">
                <span
                  className="process-counter font-display text-3xl font-bold tracking-tight text-zinc-900 tabular-nums sm:text-4xl"
                  data-target={metric.value}
                  data-suffix={metric.suffix}
                >
                  {metric.value}
                  {metric.suffix}
                </span>
                <p className="mt-1 text-xs font-medium text-zinc-500">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* About Nwaoha Becky & Software Proficiency Sub-Band */}
        <div
          id="about"
          className="mt-20 grid grid-cols-1 items-start gap-10 rounded-3xl border border-zinc-200 bg-zinc-50/70 p-7 sm:p-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-[#D99B00]">
              About Nwaoha Becky
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              Creative Direction &amp; Design Education
            </h3>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
              {DESIGNER_PROFILE.bioParagraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-5 border-t border-zinc-200 pt-4 text-sm font-medium text-zinc-800">
              &ldquo;{DESIGNER_PROFILE.philosophy}&rdquo;
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-[#0D0D10] p-6 text-white lg:col-span-5">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3.5">
              <h4 className="font-display text-base font-bold text-white">
                Software Proficiency
              </h4>
              <span className="text-xs text-zinc-400">Production Stack</span>
            </div>

            <div className="mt-5 space-y-4">
              {SOFTWARE_SKILLS.map((skill) => (
                <div key={skill.name}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-sm font-semibold text-zinc-100">{skill.name}</span>
                    <span className="font-mono text-xs font-semibold text-[#F2B705] tabular-nums">
                      {skill.level}%
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-zinc-400">{skill.specialty}</p>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: skill.level / 100 }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full w-full origin-left rounded-full bg-[#F2B705]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
