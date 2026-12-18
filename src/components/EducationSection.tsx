import React from 'react';
import { motion } from 'framer-motion';
import { Award, GraduationCap, Sparkles } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION_TIMELINE } from '../data/portfolioData';
import { useAudio } from '../context/AudioContext';

export const EducationSection: React.FC = () => {
  const { playHoverSfx } = useAudio();

  return (
    <section
      id="education"
      className="relative overflow-hidden bg-[#050505] py-24 sm:py-32"
      aria-label="Education and Certifications"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src="/assets/digital-world/frame_0001.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-20"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/75 to-[#050505]" />
        <div className="gold-hairline absolute top-0 inset-x-0" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[#4C8DFF]/8 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.34em] text-[#D6B15E]">
              ACT V // ACADEMIC FOUNDATION
            </span>
            <span className="h-[1px] w-16 bg-[#D6B15E]/40" />
          </div>
          <h2 className="mt-4 font-cinematic text-3xl font-semibold tracking-[0.12em] text-[#F5F2EB] sm:text-5xl">
            EDUCATION &amp; CERTIFICATIONS
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Animated Academic Timeline */}
          <div className="relative pl-8 lg:col-span-7 sm:pl-10">
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-3 w-[1px] bg-gradient-to-b from-[#D6B15E] via-[#4C8DFF]/60 to-transparent"
            />

            <div className="space-y-6">
              {EDUCATION_TIMELINE.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  onMouseEnter={playHoverSfx}
                  className={`relative border p-6 transition-all ${
                    edu.highlight
                      ? 'border-[#D6B15E]/50 bg-[#0B0B0D] shadow-[0_0_40px_rgba(214,177,94,0.08)]'
                      : 'border-white/10 bg-[#0B0B0D]/70 hover:border-[#D6B15E]/35'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-7 -left-[26px] flex h-3.5 w-3.5 items-center justify-center border sm:-left-[34px] ${
                      edu.highlight
                        ? 'border-[#D6B15E] bg-[#D6B15E] shadow-[0_0_12px_rgba(214,177,94,0.85)]'
                        : 'border-[#4C8DFF] bg-[#050505]'
                    }`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#D6B15E]">
                      <GraduationCap className="h-3.5 w-3.5" />
                      {edu.period}
                    </span>
                    <span className="border border-[#4C8DFF]/35 bg-[#4C8DFF]/10 px-3 py-1 font-mono-tech text-[11px] font-medium text-[#4C8DFF]">
                      {edu.metric}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display-sans text-lg font-semibold tracking-wide text-[#F5F2EB] sm:text-xl">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#D6B15E]/90">
                    {edu.institution}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#9A958B] sm:text-sm">
                    {edu.details}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-5">
            <div className="mb-5 flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#9A958B]">
              <Award className="h-4 w-4 text-[#D6B15E]" />
              <span>VERIFIED CERTIFICATIONS</span>
            </div>

            <div className="space-y-4">
              {CERTIFICATIONS.map((cert, idx) => {
                const inProgress = cert.status === 'In Progress';
                return (
                  <motion.div
                    key={cert.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, delay: idx * 0.08 }}
                    onMouseEnter={playHoverSfx}
                    className="group relative border border-white/10 bg-[#0B0B0D]/90 p-5 transition-all hover:border-[#D6B15E]/45"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9A958B]">
                          {cert.issuer}
                        </span>
                        <h3 className="mt-1.5 font-display-sans text-base font-semibold text-[#F5F2EB] group-hover:text-[#D6B15E] transition-colors">
                          {cert.title}
                        </h3>
                      </div>

                      <span
                        className={`shrink-0 border px-2.5 py-1 font-mono-tech text-[9px] uppercase tracking-[0.2em] ${
                          inProgress
                            ? 'border-[#4C8DFF]/50 bg-[#4C8DFF]/15 text-[#4C8DFF]'
                            : 'border-[#D6B15E]/45 bg-[#D6B15E]/10 text-[#D6B15E]'
                        }`}
                      >
                        {cert.status}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center gap-2 font-mono-tech text-[10px] text-[#9A958B]">
                      <Sparkles className="h-3 w-3 text-[#D6B15E]" />
                      <span>{cert.domain}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
