import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, ChevronDown, Play, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { DESIGNER_PROFILE, PORTFOLIO_METRICS } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenInquiry: () => void;
}

export function HeroSection({ onOpenInquiry }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
        clearProps: 'transform,opacity',
      })
        .from(
          '.hero-portrait-card',
          {
            scale: 0.94,
            opacity: 0,
            duration: 0.85,
            clearProps: 'transform,opacity',
          },
          '-=0.55'
        )
        .from(
          '.hero-spark',
          {
            scale: 0,
            rotation: -35,
            opacity: 0,
            duration: 0.55,
            stagger: 0.12,
            ease: 'back.out(1.7)',
          },
          '-=0.45'
        );

      gsap.to('.hero-spark', {
        y: -8,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.4,
      });

      document.querySelectorAll<HTMLElement>('.hero-counter').forEach((el) => {
        const target = Number(el.dataset.target || '0');
        const suffix = el.dataset.suffix || '';
        const counterObj = { val: 0 };
        gsap.to(counterObj, {
          val: target,
          duration: 1.4,
          delay: 0.25,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = `${Math.round(counterObj.val)}${suffix}`;
          },
        });
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} id="top" className="relative bg-white">
      {/* Obsidian Black Hero Canvas with Warm Golden Studio Glow */}
      <div className="relative overflow-hidden bg-[#070709] pt-10 pb-20 lg:pt-14 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-[460px] w-[460px] rounded-full opacity-20 blur-[110px]"
          style={{ background: 'radial-gradient(circle, #F2B705 0%, transparent 70%)' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-[8%] h-[480px] w-[480px] -translate-y-1/2 rounded-full opacity-18 blur-[100px]"
          style={{ background: 'radial-gradient(circle, #F2B705 0%, transparent 72%)' }}
        />

        <div className="relative mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Rating, Oversized Headline, CTAs & 3-Column Metrics */}
            <div className="lg:col-span-7">
              <div className="hero-stagger flex flex-wrap items-center gap-2.5 text-xs font-medium text-zinc-300">
                <span className="flex items-center gap-0.5 text-[#F2B705]" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-[#F2B705] text-[#F2B705]" />
                  ))}
                </span>
                <span className="tabular-nums font-semibold text-white">5.0 Rating</span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span>{DESIGNER_PROFILE.name} · Creative Brand Identity Designer</span>
              </div>

              <h1
                className="hero-stagger mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.65rem] lg:leading-[1.06]"
                style={{ textWrap: 'balance' }}
              >
                Explore Visual Identities That{' '}
                <span className="text-[#F2B705]">Stand Out.</span>
              </h1>

              <p className="hero-stagger mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                Transform your business ideas into sharp logos, high-converting social media
                campaigns, and unforgettable brand systems crafted by Nwaoha Becky.
              </p>

              {/* Primary & Secondary Action Buttons */}
              <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href="#work"
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-xl border border-zinc-700 bg-[#141418] px-5 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:border-[#F2B705] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                >
                  <span>Explore Portfolio</span>
                  <ArrowUpRight className="h-4 w-4 text-[#F2B705]" />
                </motion.a>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={onOpenInquiry}
                  className="group inline-flex min-h-[46px] items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-white transition-colors hover:text-[#F2B705] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F2B705] text-zinc-950 shadow-sm transition-transform group-hover:scale-105">
                    <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                  </span>
                  <span>Book a Project</span>
                </motion.button>
              </div>

              {/* 3-Column Metrics Strip with Subtle Vertical Dividers */}
              <div className="hero-stagger mt-11 grid max-w-lg grid-cols-3 divide-x divide-zinc-800 border-t border-zinc-800/90 pt-7">
                {PORTFOLIO_METRICS.map((metric, idx) => (
                  <div
                    key={metric.label}
                    className={idx === 0 ? 'pr-4' : idx === 1 ? 'px-4 sm:px-6' : 'pl-4 sm:pl-6'}
                  >
                    <span
                      className="hero-counter font-display text-2xl font-bold tracking-tight text-[#F2B705] tabular-nums sm:text-3xl"
                      data-target={metric.value}
                      data-suffix={metric.suffix}
                    >
                      {metric.value}
                      {metric.suffix}
                    </span>
                    <p className="mt-1 text-xs leading-snug text-zinc-400">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Studio Portrait Framed with Golden Four-Point Spark Motifs */}
            <div className="relative flex justify-center lg:col-span-5 lg:justify-end">
              <svg
                aria-hidden="true"
                viewBox="0 0 32 32"
                className="hero-spark pointer-events-none absolute top-10 left-2 z-20 h-9 w-9 text-[#F2B705] sm:left-6"
              >
                <path
                  fill="currentColor"
                  d="M16 0 L19.5 12.5 L32 16 L19.5 19.5 L16 32 L12.5 19.5 L0 16 L12.5 12.5 Z"
                />
              </svg>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="hero-spark pointer-events-none absolute right-2 bottom-16 z-20 h-6 w-6 text-[#F2B705]/70"
              >
                <path
                  fill="currentColor"
                  d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z"
                />
              </svg>

              <div className="hero-portrait-card relative aspect-[4/4.3] w-full max-w-[430px] overflow-hidden rounded-[28px] border border-zinc-800 bg-[#121216] shadow-2xl">
                {imgError ? (
                  <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                    <span className="font-display text-2xl font-bold text-white">
                      {DESIGNER_PROFILE.name}
                    </span>
                    <span className="mt-2 text-sm text-zinc-400">
                      {DESIGNER_PROFILE.studioName}
                    </span>
                  </div>
                ) : (
                  <img
                    src={DESIGNER_PROFILE.heroPortrait}
                    alt="Nwaoha Becky, Creative Graphic Designer and Founder of Becky Digital Creations"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent"
                />
                <div className="absolute right-0 bottom-0 left-0 p-6">
                  <p className="font-display text-lg font-semibold text-white">
                    {DESIGNER_PROFILE.name}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-300">
                    Founder · {DESIGNER_PROFILE.studioName}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Signature Curved Architectural Notch Transition into Crisp White Canvas */}
      <div className="relative -mt-1 bg-white">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 76"
          preserveAspectRatio="none"
          className="block h-12 w-full sm:h-16"
        >
          <path
            fill="#070709"
            d="M0,0 L1440,0 L1440,12 L845,12 C795,12 780,72 720,72 C660,72 645,12 595,12 L0,12 Z"
          />
        </svg>

        <motion.a
          href="#pillars"
          aria-label="Scroll down to design pillars"
          whileHover={{ y: 2 }}
          whileTap={{ scale: 0.94 }}
          className="absolute bottom-1 left-1/2 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full bg-[#070709] text-[#F2B705] ring-4 ring-white shadow-md transition-colors hover:bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
        >
          <ChevronDown className="h-5 w-5" />
        </motion.a>
      </div>
    </section>
  );
}
