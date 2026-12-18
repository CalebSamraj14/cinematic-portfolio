import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Cpu, Layers, Sparkles } from 'lucide-react';
import { SequenceCanvas } from './SequenceCanvas';
import {
  ABOUT_INTERESTS,
  DIGITAL_WORLD_FRAME_COUNT,
  PROFILE,
  getDigitalWorldFramePath,
} from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useAudio } from '../context/AudioContext';

gsap.registerPlugin(ScrollTrigger);

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const digitalProgressRef = useRef(0);
  const [activeInterest, setActiveInterest] = useState(0);
  const reducedMotion = useReducedMotion();
  const { playHoverSfx } = useAudio();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (reducedMotion) {
      digitalProgressRef.current = 0.65;
      return;
    }

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        digitalProgressRef.current = self.progress;
      },
    });

    return () => trigger.kill();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#050505] py-24 sm:py-32"
      aria-label="About Caleb Samraj D"
    >
      {/* Digital World Image Sequence Visual Backdrop */}
      <div className="pointer-events-none absolute inset-0 opacity-45">
        <SequenceCanvas
          frameCount={DIGITAL_WORLD_FRAME_COUNT}
          getFramePath={getDigitalWorldFramePath}
          progressRef={digitalProgressRef}
          scaleRange={[1.02, 1.08]}
          focalY={0.35}
          lerpFactor={0.12}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/70 to-[#050505]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/95 via-[#050505]/75 to-[#050505]/85" />
      </div>

      {/* Subtle Architectural Light Streaks */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="gold-hairline absolute top-0 inset-x-0" />
        <div className="absolute top-1/4 right-0 h-96 w-96 rounded-full bg-[#4C8DFF]/10 blur-[140px]" />
        <div className="absolute bottom-1/4 left-0 h-96 w-96 rounded-full bg-[#D6B15E]/10 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.34em] text-[#D6B15E]">
              ACT I // THE PROTAGONIST
            </span>
            <span className="h-[1px] w-16 bg-[#D6B15E]/40" />
          </div>

          <h2 className="mt-4 font-cinematic text-3xl font-semibold tracking-[0.12em] text-[#F5F2EB] sm:text-5xl">
            ENGINEERING INTELLIGENCE ACROSS SILICON &amp; CLOUD
          </h2>
        </motion.div>

        {/* Two-column Cinematic Dossier */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative & Digital World Frame Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85 }}
            className="space-y-8 lg:col-span-6"
          >
            <div className="border-l-2 border-[#D6B15E] pl-6">
              <p className="text-lg font-light leading-relaxed text-[#F5F2EB] sm:text-xl">
                {PROFILE.summary}
              </p>
              <p className="mt-5 text-sm leading-relaxed text-[#9A958B] sm:text-base">
                Rooted in Electronics &amp; Communication Engineering at Saveetha Engineering College
                and sharpened inside enterprise software teams at{' '}
                <span className="text-[#D6B15E]">Larsen &amp; Toubro (L&amp;T)</span>, Caleb unites
                hardware precision with modern Python backends, AI APIs, data intelligence, and
                automated business ecosystems.
              </p>
            </div>

            {/* Key Identity Pillars (No fabricated metrics) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="border border-[#D6B15E]/20 bg-[#0B0B0D]/80 p-4 backdrop-blur-md">
                <Cpu className="h-4 w-4 text-[#D6B15E]" />
                <div className="mt-3 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9A958B]">
                  DISCIPLINE
                </div>
                <div className="mt-1 font-display-sans text-sm font-medium text-[#F5F2EB]">
                  B.E. ECE (2026)
                </div>
              </div>

              <div className="border border-[#4C8DFF]/25 bg-[#0B0B0D]/80 p-4 backdrop-blur-md">
                <Layers className="h-4 w-4 text-[#4C8DFF]" />
                <div className="mt-3 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9A958B]">
                  EXPERIENCE
                </div>
                <div className="mt-1 font-display-sans text-sm font-medium text-[#F5F2EB]">
                  L&amp;T Software Intern
                </div>
              </div>

              <div className="border border-[#D6B15E]/20 bg-[#0B0B0D]/80 p-4 backdrop-blur-md">
                <Sparkles className="h-4 w-4 text-[#D6B15E]" />
                <div className="mt-3 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9A958B]">
                  BASE
                </div>
                <div className="mt-1 font-display-sans text-sm font-medium text-[#F5F2EB]">
                  Chennai, India
                </div>
              </div>
            </div>

            {/* Digital World Cinematic Window Preview */}
            <div className="group relative overflow-hidden border border-[#D6B15E]/25 bg-[#0B0B0D]">
              <div className="aspect-[16/9] w-full overflow-hidden">
                <SequenceCanvas
                  frameCount={DIGITAL_WORLD_FRAME_COUNT}
                  getFramePath={getDigitalWorldFramePath}
                  progressRef={digitalProgressRef}
                  scaleRange={[1.0, 1.05]}
                  focalY={0.28}
                  lerpFactor={0.14}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
              </div>
              <div className="flex items-center justify-between border-t border-[#D6B15E]/15 px-4 py-3">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-[#D6B15E]">
                  DIGITAL WORLD // SCROLL-SYNCED SEQUENCE
                </span>
                <span className="font-mono-tech text-[10px] text-[#4C8DFF]">
                  51 FRAMES
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Glowing Timeline of 6 Core Engineering Interests */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="relative lg:col-span-6"
          >
            <div className="mb-6 font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#9A958B]">
              CORE DOMAINS OF INTEREST
            </div>

            <div className="relative pl-7">
              {/* Vertical illuminated spine */}
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-2 w-[1px] bg-gradient-to-b from-[#D6B15E] via-[#4C8DFF]/60 to-transparent"
              />

              <div className="space-y-4">
                {ABOUT_INTERESTS.map((item, idx) => {
                  const isActive = activeInterest === idx;
                  return (
                    <motion.div
                      key={item.code}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.5, delay: idx * 0.06 }}
                      onMouseEnter={() => {
                        setActiveInterest(idx);
                        playHoverSfx();
                      }}
                      className={`group relative border p-4 transition-all duration-300 backdrop-blur-md ${
                        isActive
                          ? 'border-[#D6B15E]/60 bg-[#0B0B0D]/90 shadow-[0_0_28px_rgba(214,177,94,0.12)]'
                          : 'border-white/10 bg-[#0B0B0D]/55 hover:border-[#D6B15E]/35'
                      }`}
                    >
                      {/* Glowing node dot */}
                      <span
                        aria-hidden="true"
                        className={`absolute top-6 -left-[25px] h-2.5 w-2.5 rotate-45 border transition-all ${
                          isActive
                            ? 'border-[#D6B15E] bg-[#D6B15E] shadow-[0_0_12px_rgba(214,177,94,0.9)]'
                            : 'border-[#D6B15E]/50 bg-[#050505]'
                        }`}
                      />

                      <div className="flex items-center justify-between gap-4">
                        <h3 className="font-display-sans text-sm font-semibold tracking-[0.12em] text-[#F5F2EB] uppercase sm:text-base">
                          {item.title}
                        </h3>
                        <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#D6B15E]/80">
                          {item.code}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#9A958B] sm:text-sm">
                        {item.detail}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
