import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  MapPin,
  ArrowUpRight,
  Copy,
  Check,
  Send,
  X,
  Linkedin,
  Github,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { CinematicParticles } from './CinematicParticles';
import { useAudio } from '../context/AudioContext';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageBody, setMessageBody] = useState('');
  const [dispatched, setDispatched] = useState(false);
  const { playClickSfx, playHoverSfx, playTransitionSfx } = useAudio();

  const handleCopyEmail = async () => {
    playClickSfx();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    playTransitionSfx();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${senderName}\nEmail: ${senderEmail}\n\n${messageBody}`
    );
    setDispatched(true);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    window.setTimeout(() => {
      setDispatched(false);
      setModalOpen(false);
      setSenderName('');
      setSenderEmail('');
      setMessageBody('');
    }, 1500);
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#050505] pt-28 pb-16 sm:pt-36 sm:pb-20"
      aria-label="Contact Caleb Samraj"
    >
      {/* Golden & Electric-Blue Situational 4K Closing Portrait Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src="/assets/digital_world_51_4k.jpg"
          alt=""
          className="h-full w-full object-cover object-[50%_22%] opacity-25"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/75 to-[#050505]" />
        <div className="gold-hairline absolute top-0 inset-x-0" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_40%,rgba(214,177,94,0.12)_0%,rgba(76,141,255,0.05)_45%,transparent_80%)]" />
      </div>

      <div className="pointer-events-none absolute inset-0 opacity-75">
        <CinematicParticles density="ambient" interactive={false} />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
        >
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.38em] text-[#D6B15E]">
            EPILOGUE // INITIATE COLLABORATION
          </p>

          <h2 className="mx-auto mt-6 max-w-4xl font-cinematic text-3xl font-bold tracking-[0.12em] gold-text-shimmer sm:text-5xl md:text-6xl">
            LET&apos;S BUILD SOMETHING EXTRAORDINARY.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-[#9A958B] sm:text-base">
            Open to entry-level Software Developer, Python &amp; AI Engineer, Data Analyst, and
            Automation Engineering opportunities.
          </p>

          {/* Primary Professional Contact CTA */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onMouseEnter={playHoverSfx}
              onClick={() => {
                playTransitionSfx();
                setModalOpen(true);
              }}
              className="inline-flex items-center gap-3 border border-[#D6B15E] bg-[#D6B15E] px-8 py-4 font-display-sans text-xs font-semibold uppercase tracking-[0.26em] text-[#050505] transition-all hover:bg-[#F2D58B] hover:shadow-[0_0_40px_rgba(214,177,94,0.45)]"
            >
              <Mail className="h-4 w-4" />
              <span>INITIATE CONTACT</span>
            </button>

            <button
              type="button"
              onMouseEnter={playHoverSfx}
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-3 border border-[#D6B15E]/40 bg-[#0B0B0D]/80 px-6 py-4 font-mono-tech text-xs tracking-[0.18em] text-[#F5F2EB] backdrop-blur-md transition-all hover:border-[#D6B15E]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#D6B15E]" />
                  <span className="text-[#D6B15E]">COPIED EMAIL</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#D6B15E]" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Contact Grid Cards */}
        <div className="mt-16 grid grid-cols-1 gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={`mailto:${PROFILE.email}`}
            onMouseEnter={playHoverSfx}
            className="group border border-white/10 bg-[#0B0B0D]/85 p-5 backdrop-blur-md transition-all hover:border-[#D6B15E]/60"
          >
            <div className="flex items-center justify-between">
              <Mail className="h-4 w-4 text-[#D6B15E]" />
              <ArrowUpRight className="h-3.5 w-3.5 text-[#9A958B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D6B15E]" />
            </div>
            <div className="mt-4 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#9A958B]">
              EMAIL
            </div>
            <div className="mt-1 truncate text-sm font-medium text-[#F5F2EB]">
              {PROFILE.email}
            </div>
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            onMouseEnter={playHoverSfx}
            className="group border border-white/10 bg-[#0B0B0D]/85 p-5 backdrop-blur-md transition-all hover:border-[#4C8DFF]/60"
          >
            <div className="flex items-center justify-between">
              <Linkedin className="h-4 w-4 text-[#4C8DFF]" />
              <ArrowUpRight className="h-3.5 w-3.5 text-[#9A958B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4C8DFF]" />
            </div>
            <div className="mt-4 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#9A958B]">
              LINKEDIN
            </div>
            <div className="mt-1 truncate text-sm font-medium text-[#F5F2EB]">
              {PROFILE.linkedinDisplay}
            </div>
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            onMouseEnter={playHoverSfx}
            className="group border border-white/10 bg-[#0B0B0D]/85 p-5 backdrop-blur-md transition-all hover:border-[#D6B15E]/60"
          >
            <div className="flex items-center justify-between">
              <Github className="h-4 w-4 text-[#D6B15E]" />
              <ArrowUpRight className="h-3.5 w-3.5 text-[#9A958B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D6B15E]" />
            </div>
            <div className="mt-4 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#9A958B]">
              GITHUB
            </div>
            <div className="mt-1 truncate text-sm font-medium text-[#F5F2EB]">
              {PROFILE.githubDisplay}
            </div>
          </a>

          <div className="border border-white/10 bg-[#0B0B0D]/85 p-5 backdrop-blur-md">
            <div className="flex items-center justify-between">
              <MapPin className="h-4 w-4 text-[#4C8DFF]" />
              <span className="font-mono-tech text-[9px] uppercase tracking-[0.2em] text-[#D6B15E]">
                IST (UTC+5:30)
              </span>
            </div>
            <div className="mt-4 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#9A958B]">
              LOCATION
            </div>
            <div className="mt-1 text-sm font-medium text-[#F5F2EB]">
              {PROFILE.location}
            </div>
          </div>
        </div>

        {/* End Credits */}
        <div className="mt-16 border-t border-white/10 pt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="font-cinematic text-xs tracking-[0.24em] text-[#D6B15E]">
            CALEB SAMRAJ D — SOFTWARE &amp; AI ENGINEER
          </p>
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#9A958B]">
            ENGINEERED WITH PRECISION • CHENNAI, INDIA
          </p>
        </div>
      </div>

      {/* Direct Dispatch Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/85 p-4 backdrop-blur-lg"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg border border-[#D6B15E]/40 bg-[#0B0B0D] p-6 text-left shadow-[0_0_80px_rgba(214,177,94,0.2)] sm:p-8"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close contact dialog"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center border border-white/15 text-[#9A958B] hover:border-[#D6B15E] hover:text-[#D6B15E]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono-tech text-[10px] uppercase tracking-[0.28em] text-[#D6B15E]">
                DIRECT TRANSMISSION
              </span>
              <h3
                id="contact-modal-title"
                className="mt-2 font-cinematic text-2xl font-semibold tracking-[0.1em] text-[#F5F2EB]"
              >
                CONNECT WITH CALEB
              </h3>

              <form onSubmit={handleDispatch} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9A958B]"
                  >
                    YOUR NAME
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Recruiter / Engineering Lead"
                    className="mt-1.5 w-full border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-[#F5F2EB] placeholder-[#9A958B]/50 focus:border-[#D6B15E] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9A958B]"
                  >
                    YOUR EMAIL
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="mt-1.5 w-full border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-[#F5F2EB] placeholder-[#9A958B]/50 focus:border-[#D6B15E] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9A958B]"
                  >
                    MESSAGE / OPPORTUNITY BRIEF
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={messageBody}
                    onChange={(e) => setMessageBody(e.target.value)}
                    placeholder="Share role details, collaboration ideas, or project scope..."
                    className="mt-1.5 w-full border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-[#F5F2EB] placeholder-[#9A958B]/50 focus:border-[#D6B15E] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 border border-[#D6B15E] bg-[#D6B15E] px-6 py-3.5 font-display-sans text-xs font-semibold uppercase tracking-[0.24em] text-[#050505] transition-all hover:bg-[#F2D58B]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{dispatched ? 'OPENING EMAIL CLIENT...' : 'SEND TRANSMISSION'}</span>
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
};
