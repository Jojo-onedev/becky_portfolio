import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { CropBounds } from '../data/portfolioData';

/**
 * Top hairline scroll progress indicator driven by Framer Motion spring physics.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] bg-[#F2B705] origin-left z-50 pointer-events-none"
      style={{ scaleX }}
    />
  );
}

/**
 * Interactive spotlight card supporting both crisp light and obsidian dark surfaces.
 */
interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'light' | 'dark';
  onClick?: () => void;
}

export function SpotlightCard({
  children,
  className = '',
  variant = 'light',
  onClick,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const baseSurface =
    variant === 'dark'
      ? 'border-zinc-800 bg-[#121216] hover:border-[#F2B705]/45'
      : 'border-zinc-200/90 bg-white hover:border-zinc-400 shadow-sm';

  const spotlightColor =
    variant === 'dark' ? 'rgba(242, 183, 5, 0.12)' : 'rgba(242, 183, 5, 0.10)';

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      className={`relative overflow-hidden rounded-2xl border transition-colors duration-200 ${baseSurface} ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(460px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 48%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * Signature Corner-Bracket Card styled in Becky's Obsidian & Gold palette.
 */
interface CornerBracketCardProps {
  children: React.ReactNode;
  className?: string;
}

export function CornerBracketCard({ children, className = '' }: CornerBracketCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative rounded-2xl border border-zinc-200/90 bg-white p-7 shadow-sm transition-shadow duration-200 hover:shadow-md ${className}`}
    >
      {/* Top-right architectural corner bracket */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-14 w-14 rounded-tr-2xl border-t-2 border-r-2 border-zinc-900 transition-all duration-200 group-hover:h-16 group-hover:w-16 group-hover:border-[#F2B705]"
      />
      {/* Bottom-left architectural corner bracket */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-14 w-14 rounded-bl-2xl border-b-2 border-l-2 border-zinc-900 transition-all duration-200 group-hover:h-16 group-hover:w-16 group-hover:border-[#F2B705]"
      />
      <div className="relative z-10 flex h-full flex-col justify-between">{children}</div>
    </motion.div>
  );
}

/**
 * Subtle editorial marquee divider ribbon.
 */
interface MarqueeRibbonProps {
  items: string[];
}

export function MarqueeRibbon({ items }: MarqueeRibbonProps) {
  const sequence = [...items, ...items, ...items, ...items];

  return (
    <div className="w-full overflow-hidden border-y border-zinc-200 bg-zinc-50 py-3.5 select-none">
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {sequence.map((label, idx) => (
          <span
            key={idx}
            className="flex items-center gap-8 text-xs font-semibold tracking-[0.14em] uppercase text-zinc-900"
          >
            <span>{label}</span>
            <span aria-hidden="true" className="text-[#F2B705]">
              /
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Mathematically exact, distortion-free sub-rectangle viewer for 1080x1350 portfolio plates.
 */
interface CroppedArtworkFrameProps {
  src: string;
  alt: string;
  crop: CropBounds;
  titleFallback: string;
  className?: string;
  imageClassName?: string;
  fitMode?: 'fill-width' | 'contain-box';
  containerAspect?: number;
}

export function CroppedArtworkFrame({
  src,
  alt,
  crop,
  titleFallback,
  className = '',
  imageClassName = '',
  fitMode = 'fill-width',
  containerAspect = 4 / 3,
}: CroppedArtworkFrameProps) {
  const [hasError, setHasError] = useState(false);

  // Source slides are 1080 x 1350 (aspect 4:5 = 0.8)
  const exactCropAspect = (0.8 * crop.widthPct) / crop.heightPct;

  const sizingStyle: React.CSSProperties =
    fitMode === 'contain-box'
      ? exactCropAspect >= containerAspect
        ? { aspectRatio: `${exactCropAspect}`, width: '100%', height: 'auto' }
        : { aspectRatio: `${exactCropAspect}`, height: '100%', width: 'auto' }
      : { aspectRatio: `${exactCropAspect}` };

  return (
    <div
      className={`relative overflow-hidden bg-zinc-900 ${className}`}
      style={sizingStyle}
    >
      {hasError ? (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0D0D10] to-[#18181D] p-6 text-center">
          <span className="font-display text-lg font-semibold text-white">{titleFallback}</span>
          <span className="mt-1 text-xs text-zinc-400">High-resolution visual plate</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className={`absolute top-0 left-0 max-w-none select-none ${imageClassName}`}
          style={{
            width: `${(100 / crop.widthPct).toFixed(4)}%`,
            height: 'auto',
            transform: `translate(-${(crop.leftPct * 100).toFixed(4)}%, -${(crop.topPct * 100).toFixed(4)}%)`,
          }}
        />
      )}
    </div>
  );
}
