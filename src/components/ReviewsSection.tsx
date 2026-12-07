import React, { useState } from 'react';
import { Eye, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CLIENT_REVIEWS, DESIGNER_PROFILE } from '../data/portfolioData';
import { CroppedArtworkFrame, SpotlightCard } from './MotionPrimitives';

export function ReviewsSection() {
  const [showOriginalProof, setShowOriginalProof] = useState(false);

  return (
    <section className="border-t border-zinc-100 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#D99B00]">Client Feedback</p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              100+ Satisfied Clients &amp; Real Approvals
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowOriginalProof(true)}
            className="inline-flex min-h-[40px] w-fit items-center gap-2 rounded-full border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-900 transition-colors hover:border-[#070709] hover:bg-[#070709] hover:text-[#F2B705] whitespace-nowrap shrink-0"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>View Original Client Screenshots</span>
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {CLIENT_REVIEWS.map((review) => (
            <SpotlightCard key={review.id} variant="light" className="p-6 sm:p-7">
              <div className="flex items-center justify-between text-xs text-zinc-500">
                <span className="font-semibold text-[#D99B00]">{review.projectType}</span>
                <span className="font-mono tabular-nums">{review.timestamp}</span>
              </div>

              <p className="mt-4 font-display text-lg font-medium leading-snug text-zinc-900">
                &ldquo;{review.quote}&rdquo;
              </p>

              <p className="mt-4 border-t border-zinc-100 pt-3 text-xs text-zinc-500">
                {review.context} · Verified Client Message
              </p>
            </SpotlightCard>
          ))}
        </div>
      </div>

      {/* Original WhatsApp Screenshots Proof Modal */}
      <AnimatePresence>
        {showOriginalProof && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Original client review screenshots"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowOriginalProof(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-zinc-800 bg-[#0D0D10] p-5"
            >
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="font-display text-lg font-bold text-zinc-50">
                    Verified Client Review Captures
                  </h3>
                  <p className="text-xs text-zinc-400">
                    Unedited feedback messages from commissioned design deliveries
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowOriginalProof(false)}
                  aria-label="Close review screenshots"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-[#141418] text-zinc-300 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <CroppedArtworkFrame
                src={DESIGNER_PROFILE.reviewsPlateImage}
                alt="Client WhatsApp review screenshots praising Nwaoha Becky's designs"
                crop={{ leftPct: 0.09, topPct: 0.33, widthPct: 0.78, heightPct: 0.38 }}
                titleFallback="Client Review Captures"
                className="w-full rounded-xl border border-zinc-800 bg-zinc-900"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
