import React, { useEffect, useState } from 'react';
import { AudioProvider } from './context/AudioContext';
import { CinematicIntro } from './components/CinematicIntro';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsEcosystem } from './components/SkillsEcosystem';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';

export const App: React.FC = () => {
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    // Lock scroll cleanly during intro sequence so visitor enters at top of Hero
    if (!introDone) {
      document.body.style.overflow = 'hidden';
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [introDone]);

  return (
    <AudioProvider>
      <div className="relative min-h-screen bg-[#050505] text-[#F5F2EB]">
        {!introDone && <CinematicIntro onComplete={() => setIntroDone(true)} />}

        <Navbar />

        <main>
          <HeroSection />
          <AboutSection />
          <SkillsEcosystem />
          <ExperienceSection />
          <ProjectsShowcase />
          <EducationSection />
        </main>

        <ContactSection />
      </div>
    </AudioProvider>
  );
};

export default App;
