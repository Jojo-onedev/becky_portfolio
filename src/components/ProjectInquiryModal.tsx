import React, { useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { DESIGNER_PROFILE, SERVICES } from '../data/portfolioData';

interface ProjectInquiryModalProps {
  isOpen: boolean;
  initialSubject?: string;
  onClose: () => void;
}

const TIMELINES = ['Urgent (1-2 Weeks)', 'Standard (2-4 Weeks)', 'Flexible / Ongoing'];

export function ProjectInquiryModal({
  isOpen,
  initialSubject = '',
  onClose,
}: ProjectInquiryModalProps) {
  const [name, setName] = useState('');
  const [brandName, setBrandName] = useState('');
  const [selectedService, setSelectedService] = useState(SERVICES[0].title);
  const [timeline, setTimeline] = useState(TIMELINES[1]);
  const [notes, setNotes] = useState('');
  const [copiedBrief, setCopiedBrief] = useState(false);

  useEffect(() => {
    if (initialSubject) {
      const matchedService = SERVICES.find((s) => s.title === initialSubject);
      if (matchedService) {
        setSelectedService(matchedService.title);
      } else if (initialSubject === 'Design & AI Creative Mentorship') {
        setSelectedService('Design & AI Creative Training');
      } else {
        setNotes(`Inspired by: ${initialSubject}\n\n`);
      }
    }
  }, [initialSubject]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const formattedMessage = [
    `Hello Nwaoha Becky (Becky Digital Creations),`,
    ``,
    `My name is ${name.trim() || '[Your Name]'}${brandName.trim() ? ` from ${brandName.trim()}` : ''}.`,
    `Service Needed: ${selectedService}`,
    `Preferred Timeline: ${timeline}`,
    notes.trim() ? `Project Details: ${notes.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = `https://wa.me/2348160725180?text=${encodeURIComponent(formattedMessage)}`;

  const handleCopyBrief = () => {
    navigator.clipboard?.writeText(formattedMessage);
    setCopiedBrief(true);
    window.setTimeout(() => setCopiedBrief(false), 1800);
  };

  return (
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Start a project brief"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-zinc-800 bg-[#0D0D10] p-6 sm:p-8"
        >
          <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-5">
            <div>
              <p className="text-xs font-medium text-[#F2B705]">{DESIGNER_PROFILE.studioName}</p>
              <h2 className="mt-1 font-display text-2xl font-bold text-zinc-50">
                Start a Project Brief
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project brief modal"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-[#141418] text-zinc-300 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-6 space-y-5"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="brief-name" className="block text-xs font-medium text-zinc-300">
                  Your Name
                </label>
                <input
                  id="brief-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Chinedu Okafor"
                  className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#141418] px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:border-[#F2B705] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="brief-brand" className="block text-xs font-medium text-zinc-300">
                  Brand / Company
                </label>
                <input
                  id="brief-brand"
                  type="text"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  placeholder="e.g. Apex Ventures"
                  className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#141418] px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:border-[#F2B705] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="brief-service" className="block text-xs font-medium text-zinc-300">
                Service Discipline
              </label>
              <select
                id="brief-service"
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#141418] px-3.5 py-2.5 text-sm text-zinc-100 focus:border-[#F2B705] focus:outline-none"
              >
                {SERVICES.map((service) => (
                  <option key={service.title} value={service.title}>
                    {service.title}
                  </option>
                ))}
                <option value="Design & AI Creative Training">
                  Design &amp; AI Creative Training
                </option>
              </select>
            </div>

            <div>
              <span className="block text-xs font-medium text-zinc-300">Target Timeline</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {TIMELINES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTimeline(item)}
                    className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      timeline === item
                        ? 'border-[#F2B705] bg-[#F2B705]/15 text-[#F2B705]'
                        : 'border-zinc-800 bg-[#141418] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="brief-notes" className="block text-xs font-medium text-zinc-300">
                Project Goals &amp; Notes
              </label>
              <textarea
                id="brief-notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell Becky about your business, audience, and what deliverables you need..."
                className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#141418] px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:border-[#F2B705] focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-3 border-t border-zinc-800 pt-5 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#F2B705] px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-[#ffca28]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send Brief on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-[#141418] px-4 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-500"
              >
                {copiedBrief ? (
                  <>
                    <Check className="h-4 w-4 text-[#F2B705]" />
                    <span className="text-[#F2B705]">Brief Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Brief</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
