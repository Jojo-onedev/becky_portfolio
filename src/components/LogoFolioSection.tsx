import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  DESIGNER_PROFILE,
  LOGO_FOLIO_MARKS,
  LogoMarkItem,
  PORTFOLIO_PROJECTS,
  PortfolioProject,
} from '../data/portfolioData';
import { CroppedArtworkFrame } from './MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface LogoFolioSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

export function LogoFolioSection({ onSelectProject }: LogoFolioSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedLogo, setSelectedLogo] = useState<LogoMarkItem>(LOGO_FOLIO_MARKS[0]);

  const linkedProject = selectedLogo.linkedProjectId
    ? PORTFOLIO_PROJECTS.find((p) => p.id === selectedLogo.linkedProjectId)
    : undefined;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.logo-folio-animate', {
        y: 26,
        opacity: 0,
        duration: 0.72,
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
    <section ref={sectionRef} id="logos" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#D99B00]">Logo Folio</p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              15 Bespoke Marks Across Diverse Industries
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-600">
            Select any brand in the directory to inspect the concept behind its mark or launch its
            full case study.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left: High-Res Logo Folio Plate */}
          <div className="logo-folio-animate lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-zinc-200 bg-[#070709] p-4 sm:p-6 shadow-sm">
              <CroppedArtworkFrame
                src={DESIGNER_PROFILE.logoFolioImage}
                alt="Nwaoha Becky Logo Folio featuring 15 custom brand marks"
                crop={{ leftPct: 0.08, topPct: 0.245, widthPct: 0.84, heightPct: 0.67 }}
                titleFallback="Logo Folio: 15 Custom Marks"
                className="w-full rounded-xl bg-[#070709]"
              />
              <div className="mt-4 flex items-center justify-between border-t border-zinc-800 pt-3 text-xs text-zinc-400">
                <span>Original Monochromatic Vector Master Sheet</span>
                <span className="tabular-nums text-[#F2B705]">15 Marks</span>
              </div>
            </div>
          </div>

          {/* Right: Interactive 15-Brand Directory + Selected Breakdown */}
          <div className="logo-folio-animate flex flex-col justify-between gap-6 lg:col-span-6">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {LOGO_FOLIO_MARKS.map((logo, idx) => {
                const isSelected = selectedLogo.id === logo.id;
                return (
                  <motion.button
                    key={logo.id}
                    type="button"
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedLogo(logo)}
                    className={`flex flex-col items-start rounded-xl border p-3 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 ${
                      isSelected
                        ? 'border-[#070709] bg-[#070709] text-white shadow-sm'
                        : 'border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400'
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isSelected ? 'text-[#F2B705]' : 'text-zinc-400'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="mt-1 line-clamp-1 font-display text-sm font-semibold">
                      {logo.name}
                    </span>
                    <span
                      className={`mt-0.5 line-clamp-1 text-[11px] ${
                        isSelected ? 'text-zinc-300' : 'text-zinc-500'
                      }`}
                    >
                      {logo.sector}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#D99B00]">{selectedLogo.sector}</p>
                  <h3 className="mt-1 font-display text-xl font-bold text-zinc-900">
                    {selectedLogo.name}
                  </h3>
                </div>

                {linkedProject && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(linkedProject)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F2B705] px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-[#ffca28] whitespace-nowrap shrink-0"
                  >
                    <span>Open Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <p className="mt-3 text-sm leading-relaxed text-zinc-600">{selectedLogo.concept}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
