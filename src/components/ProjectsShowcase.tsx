import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, FolderGit2, Layers, X, ArrowUpRight, Check } from 'lucide-react';
import {
  DIGITAL_WORLD_FRAME_COUNT,
  FLAGSHIP_PROJECTS,
  GITHUB_ARCHIVE_REPOS,
  PROFILE,
  ProjectData,
  getDigitalWorldFramePath,
} from '../data/portfolioData';
import {
  IncidentDashboardVisual,
  LfsrCircuitVisual,
  WeatherIotVisual,
} from './ProjectVisuals';
import { useAudio } from '../context/AudioContext';
import { SequenceCanvas } from './SequenceCanvas';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const ProjectsShowcase: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const digitalProgressRef = useRef(0.5);
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const [repoFilter, setRepoFilter] = useState<string>('All');
  const { playClickSfx, playHoverSfx, playTransitionSfx } = useAudio();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (reducedMotion) {
      digitalProgressRef.current = 0.85;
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

  const repoCategories = ['All', 'Web & Supabase', 'AI & ML', 'VLSI & HDL', 'Software'];
  const filteredRepos =
    repoFilter === 'All'
      ? GITHUB_ARCHIVE_REPOS
      : GITHUB_ARCHIVE_REPOS.filter((r) => r.category === repoFilter);

  const renderVisual = (theme: ProjectData['visualTheme']) => {
    switch (theme) {
      case 'incident':
        return <IncidentDashboardVisual />;
      case 'weather':
        return <WeatherIotVisual />;
      case 'lfsr':
        return <LfsrCircuitVisual />;
    }
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative bg-[#0B0B0D] py-24 sm:py-32"
      aria-label="Project Showcases"
    >
      {/* Sticky Full-Screen Digital World (images 2) 4K Animated Background */}
      <div className="pointer-events-none absolute inset-0 overflow-x-clip">
        <div className="sticky top-0 h-screen w-full opacity-35">
          <SequenceCanvas
            frameCount={DIGITAL_WORLD_FRAME_COUNT}
            getFramePath={getDigitalWorldFramePath}
            progressRef={digitalProgressRef}
            scaleRange={[1.02, 1.09]}
            focalY={0.32}
            lerpFactor={0.12}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#0B0B0D]/65 to-[#050505]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(5,5,5,0.88)_90%)]" />
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="blue-hairline absolute top-0 inset-x-0" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.34em] text-[#4C8DFF]">
              ACT IV // FLAGSHIP PRODUCTIONS
            </span>
            <span className="h-[1px] w-16 bg-[#4C8DFF]/40" />
          </div>
          <h2 className="mt-4 font-cinematic text-3xl font-semibold tracking-[0.12em] text-[#F5F2EB] sm:text-5xl">
            FEATURED SYSTEMS &amp; ARCHITECTURES
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9A958B] sm:text-base">
            Three signature engineering builds spanning enterprise AI incident automation,
            real-time IoT environmental telemetry, and FPGA digital logic verification.
          </p>
        </motion.div>

        {/* Three Large Cinematic Project Showcases */}
        <div className="mt-16 space-y-20">
          {FLAGSHIP_PROJECTS.map((project, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.8 }}
                className="relative overflow-hidden border border-white/10 bg-[#050505]/82 p-6 backdrop-blur-md sm:p-10 lg:p-12"
              >
                {/* Top Cinematic Accent Line */}
                <div
                  aria-hidden="true"
                  className={`absolute top-0 inset-x-0 h-[2px] ${
                    idx === 1
                      ? 'bg-gradient-to-r from-transparent via-[#4C8DFF] to-transparent'
                      : 'bg-gradient-to-r from-transparent via-[#D6B15E] to-transparent'
                  }`}
                />

                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                  {/* Narrative Column */}
                  <div
                    className={`space-y-6 lg:col-span-5 ${
                      reversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs tracking-[0.28em] text-[#D6B15E]">
                        {project.number}
                      </span>
                      <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#4C8DFF]">
                        {project.category}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-cinematic text-2xl font-bold tracking-[0.08em] text-[#F5F2EB] sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-2 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#9A958B]">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-[#D7D2C8] sm:text-base">
                      {project.description}
                    </p>

                    {/* Key Features preview */}
                    <ul className="space-y-2 border-t border-white/10 pt-5">
                      {project.features.slice(0, 3).map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#9A958B] sm:text-sm"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D6B15E]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Technology Stack */}
                    <div className="flex flex-wrap gap-2">
                      {project.technology.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#D6B15E]/25 bg-[#0B0B0D] px-3 py-1 font-mono-tech text-[10px] text-[#D6B15E]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Interactive Details & Optional GitHub */}
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onMouseEnter={playHoverSfx}
                        onClick={() => {
                          playTransitionSfx();
                          setSelectedProject(project);
                        }}
                        className="inline-flex items-center gap-2 border border-[#D6B15E] bg-[#D6B15E]/10 px-5 py-2.5 font-display-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#D6B15E] transition-all hover:bg-[#D6B15E] hover:text-[#050505]"
                      >
                        <Layers className="h-3.5 w-3.5" />
                        <span>INSPECT ARCHITECTURE</span>
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 border border-white/15 px-4 py-2.5 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#F5F2EB] hover:border-[#4C8DFF] hover:text-[#4C8DFF]"
                        >
                          <FolderGit2 className="h-3.5 w-3.5" />
                          <span>SOURCE</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Interactive Cinematic Visual Column */}
                  <div
                    className={`lg:col-span-7 ${
                      reversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    {renderVisual(project.visualTheme)}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* ============================================================
         * ANALYZED GITHUB REPOSITORIES SHOWCASE (github.com/CalebSamraj14)
         * ============================================================ */}
        <div className="mt-28 border-t border-[#D6B15E]/20 pt-20">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-3">
                <FolderGit2 className="h-4 w-4 text-[#D6B15E]" />
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.3em] text-[#D6B15E]">
                  GITHUB REPOSITORY ANALYSIS // CALEBSAMRAJ14
                </span>
              </div>
              <h3 className="mt-3 font-cinematic text-2xl font-semibold tracking-[0.1em] text-[#F5F2EB] sm:text-4xl">
                OPEN-SOURCE &amp; ENGINEERING ARCHIVE
              </h3>
              <p className="mt-2 max-w-2xl text-sm text-[#9A958B]">
                Selected verified repositories analyzed from{' '}
                <a
                  href={`${PROFILE.github}?tab=repositories`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#4C8DFF] underline-offset-4 hover:underline"
                >
                  github.com/CalebSamraj14
                </a>{' '}
                across full-stack web apps, machine learning, prompt engineering, and Verilog HDL.
              </p>
            </div>

            {/* Category filter tabs */}
            <div className="flex flex-wrap gap-2">
              {repoCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    playClickSfx();
                    setRepoFilter(cat);
                  }}
                  className={`border px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] transition-colors ${
                    repoFilter === cat
                      ? 'border-[#D6B15E] bg-[#D6B15E]/15 text-[#D6B15E]'
                      : 'border-white/10 bg-[#050505] text-[#9A958B] hover:border-white/25 hover:text-[#F5F2EB]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {filteredRepos.map((repo, idx) => (
              <motion.article
                key={repo.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                onMouseEnter={playHoverSfx}
                className="group flex flex-col justify-between border border-white/10 bg-[#050505]/85 p-5 backdrop-blur-md transition-all hover:border-[#D6B15E]/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[9px] uppercase tracking-[0.2em] text-[#4C8DFF]">
                      {repo.language}
                    </span>
                    <span className="font-mono-tech text-[9px] text-[#9A958B]">
                      {repo.category}
                    </span>
                  </div>

                  <h4 className="mt-3 font-display-sans text-base font-semibold tracking-wide text-[#F5F2EB] group-hover:text-[#D6B15E] transition-colors">
                    {repo.displayName}
                  </h4>

                  <p className="mt-2 text-xs leading-relaxed text-[#9A958B]">
                    {repo.description}
                  </p>
                </div>

                <div className="mt-5 space-y-4 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {repo.highlights.map((h) => (
                      <span
                        key={h}
                        className="border border-white/10 bg-[#0B0B0D] px-2 py-0.5 font-mono-tech text-[9px] text-[#D7D2C8]"
                      >
                        {h}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={repo.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#D6B15E] hover:underline"
                    >
                      <span>GITHUB</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>

                    {repo.liveUrl && (
                      <a
                        href={repo.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#4C8DFF] hover:underline"
                      >
                        <span>LIVE</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Project Architecture Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/85 p-4 backdrop-blur-lg"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto border border-[#D6B15E]/40 bg-[#0B0B0D] p-6 shadow-[0_0_80px_rgba(214,177,94,0.18)] sm:p-8"
            >
              <button
                type="button"
                onClick={() => {
                  playClickSfx();
                  setSelectedProject(null);
                }}
                aria-label="Close project details"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center border border-white/15 text-[#9A958B] hover:border-[#D6B15E] hover:text-[#D6B15E]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono-tech text-[10px] uppercase tracking-[0.28em] text-[#D6B15E]">
                {selectedProject.number} // TECHNICAL DOSSIER
              </span>
              <h3
                id="project-modal-title"
                className="mt-2 pr-10 font-cinematic text-2xl font-bold tracking-[0.08em] text-[#F5F2EB] sm:text-3xl"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#D7D2C8]">
                {selectedProject.description}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="border border-white/10 bg-[#050505] p-5">
                  <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#D6B15E]">
                    KEY CAPABILITIES
                  </h4>
                  <ul className="mt-4 space-y-3">
                    {selectedProject.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#D7D2C8]">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D6B15E]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border border-white/10 bg-[#050505] p-5">
                  <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#4C8DFF]">
                    SYSTEM ARCHITECTURE
                  </h4>
                  <ul className="mt-4 space-y-3">
                    {selectedProject.architectureNotes.map((note) => (
                      <li key={note} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#D7D2C8]">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#4C8DFF]" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                {selectedProject.technology.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#D6B15E]/30 bg-[#050505] px-3 py-1 font-mono-tech text-[10px] text-[#D6B15E]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
