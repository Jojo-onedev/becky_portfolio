import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { DESIGNER_PROFILE } from '../data/portfolioData';

interface ContactSectionProps {
  onOpenInquiry: () => void;
}

const SOCIAL_CHANNELS = [
  { name: 'WhatsApp', handle: '+234 (0) 816 072 5180', href: 'https://wa.me/2348160725180' },
  { name: 'Instagram', handle: '@Nwaoha Becky', copyValue: 'Nwaoha Becky' },
  { name: 'LinkedIn', handle: 'Nwaoha Becky', copyValue: 'Nwaoha Becky' },
  { name: 'X / Facebook / TikTok / Pinterest', handle: 'Nwaoha Becky', copyValue: 'Nwaoha Becky' },
];

export function ContactSection({ onOpenInquiry }: ContactSectionProps) {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedSocial, setCopiedSocial] = useState<string | null>(null);

  const handleCopyPhone = () => {
    navigator.clipboard?.writeText(DESIGNER_PROFILE.phoneDisplay);
    setCopiedPhone(true);
    window.setTimeout(() => setCopiedPhone(false), 1800);
  };

  const handleCopySocial = (name: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedSocial(name);
    window.setTimeout(() => setCopiedSocial(null), 1800);
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-[#070709] py-20 text-white lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full opacity-15 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #F2B705 0%, transparent 70%)' }}
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 rounded-3xl border border-zinc-800 bg-[#121216] p-7 sm:p-10 lg:grid-cols-12 lg:p-12">
          {/* Left: High-Intent CTA */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#F2B705]">
                Like what you saw?
              </p>
              <h2
                className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                Let&apos;s Build Your Next Brand Identity Today.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                100+ satisfied clients across industries and borders, and you can be the next. Reach
                out directly via WhatsApp, phone, or launch an interactive creative brief below.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={onOpenInquiry}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F2B705] px-6 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-[#ffca28] whitespace-nowrap shrink-0"
              >
                <span>Start a Project Brief</span>
                <ArrowUpRight className="h-4 w-4" />
              </motion.button>

              <a
                href={DESIGNER_PROFILE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-zinc-700 bg-[#0D0D10] px-5 py-3 text-sm font-medium text-white transition-colors hover:border-[#F2B705] whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4 text-[#F2B705]" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right: Direct Contact Channels */}
          <div className="flex flex-col justify-between gap-4 border-t border-zinc-800 pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <div>
              <h3 className="text-xs font-semibold text-zinc-400">Direct Line &amp; WhatsApp</h3>
              <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-[#0B0B0E] p-4">
                <a
                  href={DESIGNER_PROFILE.phoneHref}
                  className="flex items-center gap-3 font-mono text-sm font-medium text-white hover:text-[#F2B705] tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#F2B705]" />
                  <span>{DESIGNER_PROFILE.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  aria-label="Copy phone number"
                  className="inline-flex items-center gap-1 rounded-md border border-zinc-800 px-2.5 py-1 text-xs text-zinc-300 transition-colors hover:border-[#F2B705] hover:text-white"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#F2B705]" />
                      <span className="text-[#F2B705]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-zinc-400">Social Profiles</h3>
              <div className="mt-3 space-y-2">
                {SOCIAL_CHANNELS.map((item) =>
                  item.href ? (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-zinc-800 bg-[#0B0B0E] px-4 py-3 text-xs transition-colors hover:border-zinc-700"
                    >
                      <span className="font-medium text-zinc-200">{item.name}</span>
                      <span className="flex items-center gap-1 text-[#F2B705]">
                        <span>{item.handle}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </a>
                  ) : (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => handleCopySocial(item.name, item.copyValue || '')}
                      className="flex w-full items-center justify-between rounded-xl border border-zinc-800 bg-[#0B0B0E] px-4 py-3 text-left text-xs transition-colors hover:border-zinc-700"
                    >
                      <span className="font-medium text-zinc-200">{item.name}</span>
                      <span className="flex items-center gap-1.5 text-zinc-400">
                        {copiedSocial === item.name ? (
                          <span className="text-[#F2B705]">Copied handle</span>
                        ) : (
                          <>
                            <span>{item.handle}</span>
                            <Copy className="h-3 w-3" />
                          </>
                        )}
                      </span>
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Clean Minimal Footer */}
        <footer className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-zinc-800/80 pt-8 text-xs text-zinc-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {DESIGNER_PROFILE.studioName} · {DESIGNER_PROFILE.name}.
            All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#pillars" className="hover:text-white transition-colors">
              Why Becky
            </a>
            <a href="#process" className="hover:text-white transition-colors">
              Process
            </a>
            <a href="#work" className="hover:text-white transition-colors">
              Portfolio
            </a>
            <a href="#logos" className="hover:text-white transition-colors">
              Logo Folio
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
