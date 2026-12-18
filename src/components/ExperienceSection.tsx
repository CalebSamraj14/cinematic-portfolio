import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, CheckCircle2, ShieldCheck } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const ExperienceSection: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const progressLineRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !timelineRef.current || !progressLineRef.current) return;

    const tween = gsap.fromTo(
      progressLineRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 75%',
          end: 'bottom 65%',
          scrub: true,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [reducedMotion]);

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#050505] py-24 sm:py-32"
      aria-label="Professional Experience"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="gold-hairline absolute top-0 inset-x-0" />
        <div className="absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-[#D6B15E]/8 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.34em] text-[#D6B15E]">
              ACT III // INDUSTRY EXPERIENCE
            </span>
            <span className="h-[1px] w-16 bg-[#D6B15E]/40" />
          </div>
          <h2 className="mt-4 font-cinematic text-3xl font-semibold tracking-[0.12em] text-[#F5F2EB] sm:text-5xl">
            ENTERPRISE ENGINEERING CREDENTIALS
          </h2>
        </motion.div>

        {/* Main L&T Experience Showcase */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Company Dossier Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <div className="sticky top-28 border border-[#D6B15E]/30 bg-[#0B0B0D]/90 p-7 backdrop-blur-md shadow-[0_0_50px_rgba(214,177,94,0.06)]">
              {/* Official Larsen & Toubro (L&T) Emblem Banner */}
              <div className="relative mb-6 flex items-center justify-between gap-4 overflow-hidden border border-[#D6B15E]/30 bg-gradient-to-r from-[#050505] via-[#0F1116] to-[#050505] p-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-sm border border-[#D6B15E]/40 bg-[#F5F2EB] p-2.5 shadow-[0_0_24px_rgba(214,177,94,0.2)]">
                    <img
                      src="/assets/lt_official_logo.png"
                      alt="Larsen & Toubro (L&T) Official Logo"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="font-mono-tech text-[9px] uppercase tracking-[0.26em] text-[#D6B15E]">
                      VERIFIED ENTERPRISE CREDENTIAL
                    </div>
                    <div className="mt-1 font-cinematic text-base font-bold tracking-[0.14em] text-[#F5F2EB]">
                      LARSEN &amp; TOUBRO
                    </div>
                    <div className="font-mono-tech text-[10px] tracking-[0.18em] text-[#4C8DFF]">
                      ENGINEERING &amp; DIGITAL SYSTEMS
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 border border-[#D6B15E]/40 bg-[#D6B15E]/10 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#D6B15E]">
                  <Briefcase className="h-3.5 w-3.5" />
                  INTERNSHIP // {EXPERIENCE.period}
                </span>
                <ShieldCheck className="h-5 w-5 text-[#4C8DFF]" />
              </div>

              <h3 className="mt-6 font-cinematic text-2xl font-bold tracking-[0.12em] text-[#F5F2EB] sm:text-3xl">
                {EXPERIENCE.company}
              </h3>

              <p className="mt-2 font-display-sans text-sm font-medium uppercase tracking-[0.22em] text-[#D6B15E]">
                {EXPERIENCE.role} | {EXPERIENCE.period}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-[#9A958B]">
                {EXPERIENCE.summary}
              </p>

              <div className="mt-7 border-t border-white/10 pt-5">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#9A958B]">
                  CORE ENTERPRISE STACK DEPLOYED
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    'HTML5 / CSS / JS',
                    'Python Services',
                    'Supabase Auth',
                    'SQL CRUD',
                    'AI APIs',
                    'Power Apps',
                    'Power Automate',
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="border border-white/10 bg-[#050505] px-2.5 py-1 font-mono-tech text-[10px] text-[#D7D2C8]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Illuminated Golden Progress Timeline */}
          <div ref={timelineRef} className="relative pl-8 lg:col-span-7 sm:pl-12">
            {/* Background track line */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-3 w-[2px] bg-white/10 sm:left-4"
            />
            {/* Illuminated Golden Scroll Progress Line */}
            <div
              ref={progressLineRef}
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-3 w-[2px] origin-top bg-gradient-to-b from-[#F2D58B] via-[#D6B15E] to-[#4C8DFF] shadow-[0_0_16px_rgba(214,177,94,0.6)] sm:left-4"
            />

            <div className="space-y-5">
              {EXPERIENCE.responsibilities.map((resp, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 22 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.55, delay: idx * 0.05 }}
                  className="group relative border border-white/10 bg-[#0B0B0D]/80 p-5 transition-all duration-300 hover:border-[#D6B15E]/50 hover:bg-[#0B0B0D]"
                >
                  {/* Illuminated Milestone Node */}
                  <span
                    aria-hidden="true"
                    className="absolute top-6 -left-[27px] flex h-4 w-4 items-center justify-center border border-[#D6B15E] bg-[#050505] shadow-[0_0_14px_rgba(214,177,94,0.55)] sm:-left-[39px]"
                  >
                    <span className="h-1.5 w-1.5 bg-[#D6B15E]" />
                  </span>

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B15E]" />
                      <p className="text-sm leading-relaxed text-[#F5F2EB] sm:text-base">
                        {resp}
                      </p>
                    </div>
                    <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#4C8DFF]/80">
                      0{idx + 1}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
