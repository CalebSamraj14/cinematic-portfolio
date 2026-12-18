import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, ArrowRight } from 'lucide-react';
import { CinematicParticles } from './CinematicParticles';
import { SequenceCanvas } from './SequenceCanvas';
import { HERO_FRAME_COUNT, getHeroFramePath, PROFILE } from '../data/portfolioData';
import { useAudio } from '../context/AudioContext';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface CinematicIntroProps {
  onComplete: () => void;
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  const { unlockAndStartAudio, playTransitionSfx } = useAudio();
  const reducedMotion = useReducedMotion();

  const [percent, setPercent] = useState(0);
  const [phase, setPhase] = useState<'black' | 'particles' | 'reveal' | 'closing'>('black');
  const progressRef = useRef(0);
  const assetLoadRef = useRef(0);
  const finishedRef = useRef(false);

  const finishIntro = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    unlockAndStartAudio();
    playTransitionSfx();
    setPhase('closing');
    window.setTimeout(() => {
      onComplete();
    }, 600);
  };

  useEffect(() => {
    if (reducedMotion) {
      setPercent(100);
      progressRef.current = 24 / HERO_FRAME_COUNT;
      setPhase('reveal');
      const t = window.setTimeout(() => finishIntro(), 1000);
      return () => window.clearTimeout(t);
    }

    const startTime = performance.now();
    const totalDuration = 3000;

    let rafId = 0;
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / totalDuration);

      if (t < 0.14) {
        setPhase('black');
      } else if (t < 0.3) {
        setPhase('particles');
      } else {
        setPhase('reveal');
      }

      // Reveal frames 1 -> 24 (golden horizon -> dust storm -> crisp 4K walking frame 24)
      const revealRatio = Math.max(0, (t - 0.15) / 0.85);
      const easedReveal = 1 - Math.pow(1 - revealRatio, 2.1);
      progressRef.current = easedReveal * (24 / HERO_FRAME_COUNT);

      const displayPct = Math.min(
        100,
        Math.round(Math.max(t * 100, assetLoadRef.current * 25 + t * 75))
      );
      setPercent(displayPct);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setPercent(100);
        window.setTimeout(() => {
          finishIntro();
        }, 380);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      <motion.div
        key="cinematic-intro"
        initial={{ opacity: 1 }}
        animate={{ opacity: phase === 'closing' ? 0 : 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        onClick={unlockAndStartAudio}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#050505]"
        role="dialog"
        aria-label="Cinematic Opening Sequence"
      >
        {/* Crisp 4K Hero JPEG sequence reveal */}
        <div
          className="absolute inset-0 transition-opacity duration-700"
          style={{
            opacity: phase === 'black' ? 0 : phase === 'particles' ? 0.45 : 0.95,
          }}
        >
          <SequenceCanvas
            frameCount={HERO_FRAME_COUNT}
            getFramePath={getHeroFramePath}
            progressRef={progressRef}
            scaleRange={[1.02, 1.0]}
            initialFrame={1}
            focalY={0.34}
            lerpFactor={0.35}
            onLoadProgress={(ratio) => {
              assetLoadRef.current = ratio;
            }}
          />
        </div>

        {/* Volumetric Golden Light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-700"
          style={{ opacity: phase === 'black' ? 0 : 1 }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(214,177,94,0.16)_0%,rgba(5,5,5,0.45)_52%,rgba(5,5,5,0.92)_90%)]" />
          <div className="absolute inset-x-0 top-1/2 h-[1px] -translate-y-1/2 bg-gradient-to-r from-transparent via-[#D6B15E]/35 to-transparent" />
        </div>

        {/* Thousands of Glowing Dust Particles */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-700"
          style={{ opacity: phase === 'black' ? 0.25 : 0.95 }}
        >
          <CinematicParticles density="intense" interactive={false} />
        </div>

        {/* Letterbox Cinema Bars */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-[#050505] sm:h-12" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-[#050505] sm:h-12" />

        {/* Skip Intro Action */}
        <div className="absolute top-6 right-5 z-20 flex items-center gap-3 sm:top-8 sm:right-10">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              finishIntro();
            }}
            className="group flex items-center gap-2 border border-[#D6B15E]/40 bg-[#050505]/75 px-4 py-2 font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#D6B15E] backdrop-blur-md transition-all hover:border-[#D6B15E] hover:bg-[#D6B15E]/15"
          >
            <span>SKIP INTRO</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Central Studio Billing & Loading HUD */}
        <div className="relative z-10 flex max-w-2xl flex-col items-center px-6 text-center">
          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.5em' }}
            animate={{ opacity: 0.9, letterSpacing: '0.36em' }}
            transition={{ duration: 1.0, ease: 'easeOut' }}
            className="font-mono-tech text-[10px] uppercase text-[#D6B15E] sm:text-xs"
          >
            CALEB SAMRAJ STUDIOS PRESENTS
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: phase === 'black' ? 0 : 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2 }}
            className="mt-5 font-cinematic text-3xl font-semibold tracking-[0.2em] text-[#F5F2EB] sm:text-5xl"
          >
            {PROFILE.displayName}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === 'reveal' ? 0.9 : 0.55 }}
            transition={{ duration: 0.7 }}
            className="mt-3 font-display-sans text-xs tracking-[0.3em] text-[#D6B15E] uppercase sm:text-sm"
          >
            {PROFILE.role} • {PROFILE.concept}
          </motion.p>

          {/* Luxury Loading Bar & Percentage */}
          <div className="mt-10 w-64 sm:w-80">
            <div className="mb-2 flex items-center justify-between font-mono-tech text-[11px] tracking-[0.24em] text-[#D6B15E]">
              <span>LOADING 4K SEQUENCE</span>
              <span>{String(percent).padStart(3, '0')}%</span>
            </div>
            <div className="h-[2px] w-full overflow-hidden bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-[#D6B15E]/60 via-[#F2D58B] to-[#4C8DFF] transition-all duration-150"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>

          <motion.button
            type="button"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            onClick={(e) => {
              e.stopPropagation();
              finishIntro();
            }}
            className="mt-8 inline-flex items-center gap-2.5 border border-[#D6B15E]/55 bg-[#0B0B0D]/80 px-5 py-2.5 font-display-sans text-[11px] font-medium uppercase tracking-[0.25em] text-[#F5F2EB] backdrop-blur-md transition-all hover:border-[#D6B15E] hover:bg-[#D6B15E]/15 hover:shadow-[0_0_28px_rgba(214,177,94,0.25)]"
          >
            <Volume2 className="h-3.5 w-3.5 text-[#D6B15E]" />
            <span>ENTER EXPERIENCE</span>
          </motion.button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
