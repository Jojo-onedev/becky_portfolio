import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  ProjectCategory,
} from '../data/portfolioData';
import { CroppedArtworkFrame, SpotlightCard } from './MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

type FilterTab = 'all' | ProjectCategory;

interface PortfolioSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

const FILTER_TABS: { id: FilterTab; label: string; count: number }[] = [
  { id: 'all', label: 'All Projects', count: PORTFOLIO_PROJECTS.length },
  {
    id: 'brand-identity',
    label: 'Brand Identity',
    count: PORTFOLIO_PROJECTS.filter((p) => p.category === 'brand-identity').length,
  },
  {
    id: 'social-media',
    label: 'Social Media',
    count: PORTFOLIO_PROJECTS.filter((p) => p.category === 'social-media').length,
  },
];

export function PortfolioSection({ onSelectProject }: PortfolioSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'all') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.portfolio-header-animate', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="bg-[#070709] py-20 text-white lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header + Interactive Segmented Filter */}
        <div className="portfolio-header-animate flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#F2B705]">
              Our Signature Showcase
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Featured Brand Identities &amp; Campaigns
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Click any high-resolution board to inspect real-world mockups, color specifications,
              and logo symbolism.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter portfolio projects by category"
            className="inline-flex w-fit items-center gap-1 rounded-xl border border-zinc-800 bg-[#121216] p-1"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] ${
                    isActive ? 'text-zinc-950' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-portfolio-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#F2B705]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5 tabular-nums">
                    <span>{tab.label}</span>
                    <span className={isActive ? 'text-zinc-800' : 'text-zinc-500'}>
                      ({tab.count})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* High-Resolution Bento / Gallery Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => {
              const isLeadFeature = activeFilter === 'all' && index === 0;
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className={isLeadFeature ? 'md:col-span-2 lg:col-span-2' : ''}
                >
                  <SpotlightCard variant="dark" className="group h-full">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="flex h-full w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] rounded-2xl"
                    >
                      {/* Gallery Passe-Partout Frame */}
                      <div
                        className={`relative flex w-full items-center justify-center overflow-hidden border-b border-zinc-800 bg-[#16161B] p-4 ${
                          isLeadFeature ? 'aspect-[16/10]' : 'aspect-[4/3]'
                        }`}
                      >
                        <div className="flex h-full w-full items-center justify-center transition-transform duration-300 ease-out group-hover:scale-[1.025]">
                          <CroppedArtworkFrame
                            src={project.image}
                            alt={`${project.title} high-resolution design board`}
                            crop={project.crop}
                            titleFallback={project.title}
                            fitMode="contain-box"
                            containerAspect={isLeadFeature ? 16 / 10 : 4 / 3}
                            className="rounded-lg shadow-lg"
                          />
                        </div>

                        <div className="pointer-events-none absolute right-4 bottom-4 flex h-9 w-9 items-center justify-center rounded-full border border-zinc-700 bg-[#070709]/90 text-white opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:opacity-100">
                          <ArrowUpRight className="h-4 w-4 text-[#F2B705]" />
                        </div>
                      </div>

                      {/* Clean Unboxed Metadata & Editorial Title */}
                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                            <span className="font-medium text-[#F2B705]">
                              {project.categoryLabel}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{project.industry}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{project.year}</span>
                          </div>

                          <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-[#F2B705]">
                            {project.title}
                          </h3>

                          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-400">
                            {project.summary}
                          </p>
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-zinc-800 pt-4">
                          <div className="flex items-center gap-2">
                            {project.palette.map((swatch) => (
                              <span
                                key={swatch.hex}
                                title={`${swatch.name} (${swatch.hex})`}
                                className="h-3.5 w-3.5 rounded-full border border-white/25"
                                style={{ backgroundColor: swatch.hex }}
                              />
                            ))}
                          </div>
                          <span className="text-xs font-semibold text-zinc-200 transition-colors group-hover:text-[#F2B705]">
                            Inspect Case Study
                          </span>
                        </div>
                      </div>
                    </button>
                  </SpotlightCard>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
