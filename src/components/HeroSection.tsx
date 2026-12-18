import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, Compass, Mail, Volume2 } from 'lucide-react';
import { SequenceCanvas } from './SequenceCanvas';
import { CinematicParticles } from './CinematicParticles';
import { HERO_FRAME_COUNT, PROFILE, getHeroFramePath } from '../data/portfolioData';
import { useAudio } from '../context/AudioContext';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

// 10 pure AI-restored 4K walking keyframes (zero 480p soft frames)
const HERO_WALK_FRAMES = [18, 20, 24, 27, 30, 33, 36, 39, 42, 48];

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef(0);
  const [mouseParallax, setMouseParallax] = useState({ x: 0, y: 0 });
  const [scrollRatio, setScrollRatio] = useState(0);
  const { hasInteracted, isPlaying, unlockAndStartAudio, playHoverSfx, playTransitionSfx } = useAudio();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (reducedMotion) {
      progressRef.current = 1;
      setScrollRatio(1);
      return;
    }

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        // 0% -> 72% of Hero scroll walks continuously across all 31 frames (18 -> 48).
        // 72% -> 100% HOLDS cleanly on the full crisp 4K portrait (frame 48) before scrolling down.
        const walkPhase = Math.min(1, p / 0.72);
        progressRef.current = walkPhase;
        setScrollRatio(p);
      },
    });

    return () => {
      trigger.kill();
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouseParallax({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [reducedMotion]);

  const scrollToSection = (id: string) => {
    playTransitionSfx();
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const fullImageVisible = scrollRatio >= 0.72;
  const walkPct = Math.min(100, Math.round((scrollRatio / 0.72) * 100));

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-[300vh] w-full bg-[#050505]"
      aria-label="Hero — Caleb Samraj"
    >
      {/* Sticky Fullscreen 4K Viewport — Holds until full portrait is visible before scrolling down */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#050505]">
        {/* Crisp 1:1 Pixel 4K Character Walk Sequence positioned below navbar for full headroom */}
        <div className="absolute inset-x-0 top-14 bottom-0">
          <SequenceCanvas
            frameCount={HERO_FRAME_COUNT}
            getFramePath={getHeroFramePath}
            progressRef={progressRef}
            keyframeNumbers={HERO_WALK_FRAMES}
            scaleRange={[1.0, 1.0]}
            focalY={0.5}
            lerpFactor={0.42}
          />
        </div>

        {/* Edge-only Hollywood Vignette & Rim Light — leaves center walking legs & shoes unobstructed */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="light-streak-sweep absolute top-[32%] left-0 h-[1px] w-[50%] bg-gradient-to-r from-transparent via-[#D6B15E]/30 to-transparent" />
          {/* Subtle bottom edge fade (14%) & left-side text scrim ONLY — never hides legs/feet */}
          <div className="absolute inset-x-0 bottom-0 h-[14%] bg-gradient-to-t from-[#050505]/90 to-transparent" />
          <div className="absolute inset-y-0 left-0 w-[44%] bg-gradient-to-r from-[#050505]/85 via-[#050505]/35 to-transparent" />
          <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#050505]/70 to-transparent" />
        </div>

        {/* Golden & Blue Atmospheric Dust Particles */}
        <div className="pointer-events-none absolute inset-0 opacity-85">
          <CinematicParticles density="ambient" interactive />
        </div>

        {/* Foreground Editorial Typography Overlay */}
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-between px-5 pt-24 pb-10 sm:px-8 sm:pt-28 sm:pb-12">
          {/* Top Cinema Billing Metadata */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-3"
            >
              <span className="h-[1px] w-8 bg-[#D6B15E]" />
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.32em] text-[#D6B15E] sm:text-xs">
                {PROFILE.concept}
              </span>
            </motion.div>

            {!isPlaying && (
              <motion.button
                type="button"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                onClick={unlockAndStartAudio}
                className="inline-flex items-center gap-2 border border-[#D6B15E]/35 bg-[#0B0B0D]/80 px-3.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#D6B15E] backdrop-blur-md transition-all hover:border-[#D6B15E] hover:bg-[#D6B15E]/15"
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span>{hasInteracted ? 'RESUME SOUNDTRACK' : 'PLAY SOUNDTRACK'}</span>
              </motion.button>
            )}
          </div>

          {/* Lower / Left Monumental Title Block */}
          <div
            className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12"
            style={{
              transform: reducedMotion
                ? 'none'
                : `translate3d(${mouseParallax.x * 4}px, ${-Math.min(20, scrollRatio * 20)}px, 0)`,
            }}
          >
            <div className="lg:col-span-8">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.1 }}
                className="font-display-sans text-xs font-semibold uppercase tracking-[0.38em] text-[#4C8DFF] sm:text-sm"
              >
                {PROFILE.role}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.95, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="mt-2 font-cinematic text-4xl font-bold tracking-[0.14em] gold-text-shimmer sm:text-6xl md:text-7xl lg:text-[5.1rem] lg:leading-[1.02]"
              >
                {PROFILE.displayName}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.35 }}
                className="mt-4 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#D6B15E]/95 sm:text-xs"
              >
                {PROFILE.disciplines}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.48 }}
                className="mt-4 max-w-xl text-base font-light leading-relaxed text-[#E5E0D5] sm:text-lg"
              >
                &ldquo;{PROFILE.tagline}&rdquo;
              </motion.p>

              {/* Hero CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.6 }}
                className="mt-7 flex flex-wrap items-center gap-4"
              >
                <button
                  type="button"
                  onMouseEnter={playHoverSfx}
                  onClick={() => scrollToSection('#projects')}
                  className="group relative inline-flex items-center gap-3 overflow-hidden border border-[#D6B15E] bg-[#D6B15E] px-6 py-3.5 font-display-sans text-xs font-semibold uppercase tracking-[0.24em] text-[#050505] transition-all hover:bg-[#F2D58B] hover:shadow-[0_0_32px_rgba(214,177,94,0.45)]"
                >
                  <Compass className="h-4 w-4" />
                  <span>EXPLORE MY WORK</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </button>

                <button
                  type="button"
                  onMouseEnter={playHoverSfx}
                  onClick={() => scrollToSection('#contact')}
                  className="inline-flex items-center gap-3 border border-[#D6B15E]/45 bg-[#0B0B0D]/80 px-6 py-3.5 font-display-sans text-xs font-semibold uppercase tracking-[0.24em] text-[#F5F2EB] backdrop-blur-md transition-all hover:border-[#4C8DFF] hover:text-[#4C8DFF] hover:shadow-[0_0_24px_rgba(76,141,255,0.2)]"
                >
                  <Mail className="h-4 w-4 text-[#D6B15E]" />
                  <span>LET&apos;S CONNECT</span>
                </button>
              </motion.div>
            </div>

            {/* Right Scroll Cue & Sequence Lock Status */}
            <div className="flex items-end justify-between lg:col-span-4 lg:flex-col lg:items-end lg:gap-4">
              <div className="hidden border border-[#D6B15E]/25 bg-[#0B0B0D]/80 px-4 py-3 backdrop-blur-md sm:block">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#9A958B]">
                  {fullImageVisible ? 'FULL REVEAL COMPLETE' : 'SCROLL TO REVEAL FULL PORTRAIT'}
                </div>
                <div className="mt-2 flex items-center gap-3">
                  <div className="h-[2px] w-28 overflow-hidden bg-white/10">
                    <div
                      className={`h-full transition-all duration-100 ${
                        fullImageVisible ? 'bg-[#4C8DFF]' : 'bg-[#D6B15E]'
                      }`}
                      style={{ width: `${walkPct}%` }}
                    />
                  </div>
                  <span className="font-mono-tech text-[10px] text-[#D6B15E]">
                    {String(walkPct).padStart(3, '0')}%
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => scrollToSection('#about')}
                className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.28em] text-[#9A958B] transition-colors hover:text-[#D6B15E]"
              >
                <span>{fullImageVisible ? 'CONTINUE TO ACT I' : 'SCROLL DOWN'}</span>
                <span className="inline-block h-6 w-[1px] bg-gradient-to-b from-[#D6B15E] to-transparent" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
