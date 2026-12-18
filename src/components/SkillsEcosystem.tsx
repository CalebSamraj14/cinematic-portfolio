import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, BarChart3, Bot, Database, Cpu, Wrench } from 'lucide-react';
import {
  DIGITAL_WORLD_FRAME_COUNT,
  SKILL_CATEGORIES,
  SkillCategory,
  getDigitalWorldFramePath,
} from '../data/portfolioData';
import { useAudio } from '../context/AudioContext';
import { SequenceCanvas } from './SequenceCanvas';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  programming: <Code2 className="h-5 w-5" />,
  analytics: <BarChart3 className="h-5 w-5" />,
  'ai-automation': <Bot className="h-5 w-5" />,
  'database-backend': <Database className="h-5 w-5" />,
  embedded: <Cpu className="h-5 w-5" />,
  tools: <Wrench className="h-5 w-5" />,
};

export const SkillsEcosystem: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const digitalProgressRef = useRef(0.35);
  const [selectedId, setSelectedId] = useState<string>('all');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const { playClickSfx, playHoverSfx } = useAudio();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (reducedMotion) {
      digitalProgressRef.current = 0.48;
      return;
    }

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        // Scrub through neural-threads portion of Digital World (frames ~15 -> 40)
        digitalProgressRef.current = 0.25 + self.progress * 0.55;
      },
    });

    return () => trigger.kill();
  }, [reducedMotion]);

  const visibleCategories: SkillCategory[] =
    selectedId === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedId);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0B0B0D] py-24 sm:py-32"
      aria-label="Technical Skills Ecosystem"
    >
      {/* Digital World (images 2) 4K Sequence Backdrop */}
      <div className="pointer-events-none absolute inset-0 opacity-35">
        <SequenceCanvas
          frameCount={DIGITAL_WORLD_FRAME_COUNT}
          getFramePath={getDigitalWorldFramePath}
          progressRef={digitalProgressRef}
          scaleRange={[1.04, 1.1]}
          focalY={0.3}
          lerpFactor={0.12}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#0B0B0D]/75 to-[#050505]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_20%,rgba(5,5,5,0.88)_85%)]" />
      </div>

      {/* Background Architectural Neural Grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="blue-hairline absolute top-0 inset-x-0" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(214,177,94,0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(76,141,255,0.25) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
        <div className="absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D6B15E]/[0.05] blur-[150px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.34em] text-[#4C8DFF]">
                ACT II // TECHNOLOGY ECOSYSTEM
              </span>
              <span className="h-[1px] w-16 bg-[#4C8DFF]/40" />
            </div>
            <h2 className="mt-4 font-cinematic text-3xl font-semibold tracking-[0.12em] text-[#F5F2EB] sm:text-5xl">
              ENGINEERING &amp; AI TOOLKIT
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9A958B] sm:text-base">
              An interconnected stack spanning software engineering, analytical intelligence,
              generative AI automation, cloud databases, and RTL hardware design.
            </p>
          </div>

          {/* Interactive Ecosystem Filter Bar */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter skill categories">
            <button
              type="button"
              role="tab"
              aria-selected={selectedId === 'all'}
              onClick={() => {
                playClickSfx();
                setSelectedId('all');
              }}
              className={`border px-3.5 py-2 font-mono-tech text-[10px] uppercase tracking-[0.2em] transition-all ${
                selectedId === 'all'
                  ? 'border-[#D6B15E] bg-[#D6B15E]/15 text-[#D6B15E]'
                  : 'border-white/10 bg-[#050505]/70 text-[#9A958B] hover:border-[#D6B15E]/40 hover:text-[#F5F2EB]'
              }`}
            >
              ALL NODES
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedId === cat.id}
                onClick={() => {
                  playClickSfx();
                  setSelectedId(cat.id);
                }}
                className={`border px-3.5 py-2 font-mono-tech text-[10px] uppercase tracking-[0.2em] transition-all ${
                  selectedId === cat.id
                    ? cat.accent === 'blue'
                      ? 'border-[#4C8DFF] bg-[#4C8DFF]/15 text-[#4C8DFF]'
                      : 'border-[#D6B15E] bg-[#D6B15E]/15 text-[#D6B15E]'
                    : 'border-white/10 bg-[#050505]/70 text-[#9A958B] hover:border-[#D6B15E]/40 hover:text-[#F5F2EB]'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Central Animated Ecosystem Connection SVG Diagram (Desktop Topology Overview) */}
        <div className="relative mt-12 hidden overflow-hidden border border-[#D6B15E]/15 bg-[#050505]/80 p-6 lg:block">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.28em] text-[#D6B15E]">
              INTERACTIVE ARCHITECTURE TOPOLOGY // HOVER OR SELECT A NODE
            </span>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#9A958B]">
              6 INTEGRATED DOMAINS • 34 CAPABILITIES
            </span>
          </div>

          <div className="relative mt-4 h-44 w-full">
            <svg
              viewBox="0 0 1200 180"
              className="h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="goldLine" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#D6B15E" stopOpacity="0.15" />
                  <stop offset="50%" stopColor="#D6B15E" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#4C8DFF" stopOpacity="0.35" />
                </linearGradient>
              </defs>

              {/* Connecting lines from center hub (600, 34) to 6 category nodes */}
              {[100, 300, 500, 700, 900, 1100].map((targetX, i) => {
                const cat = SKILL_CATEGORIES[i];
                const active = hoveredId === cat.id || selectedId === cat.id;
                return (
                  <g key={cat.id}>
                    <path
                      d={`M 600 32 C 600 88, ${targetX} 68, ${targetX} 126`}
                      fill="none"
                      stroke={active ? (cat.accent === 'blue' ? '#4C8DFF' : '#D6B15E') : 'url(#goldLine)'}
                      strokeWidth={active ? 2.2 : 1}
                      strokeDasharray={active ? 'none' : '4 5'}
                      opacity={active ? 1 : 0.45}
                    />
                    <circle
                      cx={targetX}
                      cy={126}
                      r={active ? 6 : 4}
                      fill={cat.accent === 'blue' ? '#4C8DFF' : '#D6B15E'}
                    />
                  </g>
                );
              })}

              {/* Central Core Node */}
              <rect
                x="410"
                y="8"
                width="380"
                height="34"
                fill="#0B0B0D"
                stroke="#D6B15E"
                strokeWidth="1.2"
              />
              <text
                x="600"
                y="29"
                textAnchor="middle"
                fill="#F5F2EB"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
                letterSpacing="2"
              >
                THE CORE STACK // SOFTWARE • AI • DATA • IOT
              </text>
            </svg>

            {/* Bottom node labels aligned to SVG */}
            <div className="absolute right-0 bottom-1 left-0 grid grid-cols-6 gap-2 text-center">
              {SKILL_CATEGORIES.map((cat) => {
                const active = hoveredId === cat.id || selectedId === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onMouseEnter={() => {
                      setHoveredId(cat.id);
                      playHoverSfx();
                    }}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => {
                      playClickSfx();
                      setSelectedId(selectedId === cat.id ? 'all' : cat.id);
                    }}
                    className={`font-mono-tech text-[10px] tracking-[0.18em] transition-colors ${
                      active ? 'text-[#D6B15E]' : 'text-[#9A958B] hover:text-[#F5F2EB]'
                    }`}
                  >
                    {cat.title}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Interactive Technology Cards Grid */}
        <div
          className={`mt-10 grid grid-cols-1 gap-6 ${
            visibleCategories.length === 1
              ? 'md:grid-cols-1 max-w-3xl mx-auto'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleCategories.map((category, idx) => {
            const isHovered = hoveredId === category.id;
            const isBlue = category.accent === 'blue';
            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.05 }}
                onMouseEnter={() => {
                  setHoveredId(category.id);
                  playHoverSfx();
                }}
                onMouseLeave={() => setHoveredId(null)}
                className={`group relative flex flex-col justify-between border bg-[#050505]/90 p-6 transition-all duration-300 ${
                  isHovered
                    ? isBlue
                      ? 'border-[#4C8DFF]/70 shadow-[0_0_32px_rgba(76,141,255,0.16)]'
                      : 'border-[#D6B15E]/70 shadow-[0_0_32px_rgba(214,177,94,0.16)]'
                    : 'border-white/10 hover:border-white/25'
                }`}
              >
                {/* Top corner accent line */}
                <div
                  aria-hidden="true"
                  className={`absolute top-0 left-0 h-[2px] transition-all duration-500 ${
                    isHovered ? 'w-full' : 'w-12'
                  } ${isBlue ? 'bg-[#4C8DFF]' : 'bg-[#D6B15E]'}`}
                />

                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-10 w-10 items-center justify-center border ${
                        isBlue
                          ? 'border-[#4C8DFF]/35 bg-[#4C8DFF]/10 text-[#4C8DFF]'
                          : 'border-[#D6B15E]/35 bg-[#D6B15E]/10 text-[#D6B15E]'
                      }`}
                    >
                      {CATEGORY_ICONS[category.id]}
                    </div>
                    <span className="font-mono-tech text-[10px] tracking-[0.24em] text-[#9A958B]">
                      {category.code}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display-sans text-lg font-semibold tracking-[0.16em] text-[#F5F2EB]">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#9A958B]">
                    {category.summary}
                  </p>
                </div>

                {/* Technology Nodes — zero fabricated percentages */}
                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono-tech text-[11px] tracking-wide transition-colors ${
                        isHovered
                          ? isBlue
                            ? 'border-[#4C8DFF]/40 bg-[#4C8DFF]/10 text-[#F5F2EB]'
                            : 'border-[#D6B15E]/40 bg-[#D6B15E]/10 text-[#F5F2EB]'
                          : 'border-white/10 bg-[#0B0B0D] text-[#D7D2C8]'
                      }`}
                    >
                      <span
                        className={`h-1 w-1 rounded-full ${
                          isBlue ? 'bg-[#4C8DFF]' : 'bg-[#D6B15E]'
                        }`}
                      />
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
