import React, { useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PortfolioProject } from '../data/portfolioData';
import { CroppedArtworkFrame } from './MotionPrimitives';

interface CaseStudyModalProps {
  project: PortfolioProject | null;
  allProjects: PortfolioProject[];
  onClose: () => void;
  onSelectProject: (project: PortfolioProject) => void;
  onRequestSimilar: (projectTitle: string) => void;
}

export function CaseStudyModal({
  project,
  allProjects,
  onClose,
  onSelectProject,
  onRequestSimilar,
}: CaseStudyModalProps) {
  const [viewMode, setViewMode] = useState<'board' | 'full-plate'>('board');
  const [zoomed, setZoomed] = useState(false);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  useEffect(() => {
    setZoomed(false);
    setViewMode('board');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const currentIndex = allProjects.findIndex((p) => p.id === project.id);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && currentIndex >= 0) {
        const next = allProjects[(currentIndex + 1) % allProjects.length];
        onSelectProject(next);
      } else if (e.key === 'ArrowLeft' && currentIndex >= 0) {
        const prev = allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
        onSelectProject(prev);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, allProjects, onClose, onSelectProject]);

  const handleCopyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1600);
  };

  if (!project) return null;

  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject = allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  return (
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} case study`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-3 backdrop-blur-md sm:p-6"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 12 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-[#0D0D10] shadow-2xl lg:flex-row"
        >
          {/* Left Stage: High-Resolution Artwork Inspector */}
          <div className="relative flex flex-1 flex-col border-b border-zinc-800 bg-[#141418] lg:border-r lg:border-b-0">
            {/* Viewer Controls Toolbar */}
            <div className="flex items-center justify-between gap-3 border-b border-zinc-800/80 px-4 py-3">
              <div className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-[#0B0B0E] p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('board')}
                  className={`rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    viewMode === 'board'
                      ? 'bg-[#F2B705] text-zinc-950'
                      : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  Design Board
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('full-plate')}
                  className={`rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    viewMode === 'full-plate'
                      ? 'bg-[#F2B705] text-zinc-950'
                      : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  Full Slide Plate
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#0B0B0E] px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
                >
                  {zoomed ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
                  <span>{zoomed ? 'Fit' : 'Zoom'}</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study viewer"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-[#0B0B0E] text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white lg:hidden"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Artwork Viewport */}
            <div className="flex-1 overflow-auto p-4 sm:p-8">
              <div
                className={`mx-auto flex min-h-[280px] items-center justify-center transition-transform duration-300 ease-out ${
                  zoomed ? 'scale-125 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                }`}
                onClick={() => setZoomed((z) => !z)}
              >
                {viewMode === 'board' ? (
                  <CroppedArtworkFrame
                    src={project.image}
                    alt={`${project.title} visual board`}
                    crop={project.crop}
                    titleFallback={project.title}
                    className="w-full max-w-2xl rounded-xl border border-zinc-800 shadow-2xl"
                  />
                ) : (
                  <img
                    src={project.image}
                    alt={`${project.title} full presentation plate`}
                    referrerPolicy="no-referrer"
                    className="max-h-[70vh] w-auto rounded-xl border border-zinc-800 object-contain shadow-2xl"
                  />
                )}
              </div>
            </div>

            {/* Bottom Prev / Next Navigation */}
            <div className="flex items-center justify-between border-t border-zinc-800/80 px-4 py-3 text-xs">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-medium text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
                <span className="truncate max-w-[140px] sm:max-w-[200px]">{prevProject.title}</span>
              </button>

              <span className="text-zinc-500 tabular-nums">
                {currentIndex + 1} / {allProjects.length}
              </span>

              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-medium text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white"
              >
                <span className="truncate max-w-[140px] sm:max-w-[200px]">{nextProject.title}</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Panel: Case Study Dossier */}
          <div className="flex w-full flex-col justify-between overflow-y-auto p-6 lg:w-[400px] lg:p-7">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                    <span className="text-[#F2B705]">{project.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.industry}</span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-50">
                    {project.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study viewer"
                  className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-[#141418] text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white lg:inline-flex"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-zinc-300">
                <p>{project.summary}</p>
                <div className="border-t border-zinc-800/80 pt-4">
                  <h3 className="text-xs font-semibold text-zinc-100">Symbolism &amp; Direction</h3>
                  <p className="mt-1.5 text-zinc-400">{project.conceptNotes}</p>
                </div>
                <div className="border-t border-zinc-800/80 pt-4">
                  <h3 className="text-xs font-semibold text-zinc-100">Rollout &amp; Application</h3>
                  <p className="mt-1.5 text-zinc-400">{project.outcome}</p>
                </div>
              </div>

              {/* Interactive Copyable Color Palette */}
              <div className="mt-6 border-t border-zinc-800/80 pt-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-semibold text-zinc-100">Brand Palette</h3>
                  <span className="text-[11px] text-zinc-500">Click swatch to copy HEX</span>
                </div>
                <div className="mt-3 grid grid-cols-1 gap-2">
                  {project.palette.map((swatch) => (
                    <button
                      key={swatch.hex}
                      type="button"
                      onClick={() => handleCopyHex(swatch.hex)}
                      className="flex items-center justify-between rounded-lg border border-zinc-800/80 bg-[#141418] px-3 py-2 text-left transition-colors hover:border-zinc-700"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="h-5 w-5 rounded-md border border-white/15"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <span className="text-xs font-medium text-zinc-200">{swatch.name}</span>
                      </div>
                      <span className="flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                        {copiedHex === swatch.hex ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#F2B705]" />
                            <span className="text-[#F2B705]">Copied</span>
                          </>
                        ) : (
                          <>
                            <span>{swatch.hex}</span>
                            <Copy className="h-3 w-3" />
                          </>
                        )}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Typography & Deliverables */}
              <div className="mt-5 grid grid-cols-1 gap-3 border-t border-zinc-800/80 pt-4 text-xs">
                <div>
                  <span className="font-semibold text-zinc-200">Typography: </span>
                  <span className="text-zinc-400">{project.typography}</span>
                </div>
                <div>
                  <span className="font-semibold text-zinc-200">Deliverables: </span>
                  <span className="text-zinc-400">{project.deliverables.join(' · ')}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-zinc-800 pt-5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestSimilar(project.title);
                }}
                className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#F2B705] px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-[#ffca28]"
              >
                Request a Similar Project
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
