import React, { useState, useRef } from 'react';
import { Preloader } from './components/Preloader';
import { ParticleBackground } from './components/ParticleBackground';
import { CursorGlow } from './components/CursorGlow';
import { ConfettiCanvas, ConfettiRef } from './components/ConfettiCanvas';
import { Navbar } from './components/Navbar';
import { CommandPalette } from './components/CommandPalette';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ResearchSection } from './components/ResearchSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { EducationSection } from './components/EducationSection';
import { AchievementsSection } from './components/AchievementsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const confettiRef = useRef<ConfettiRef>(null);

  return (
    <div className="relative min-h-screen bg-[#090909] text-white selection:bg-[#7C3AED] selection:text-white overflow-x-hidden">
      {/* Background Visual Layer */}
      <Preloader />
      <ParticleBackground />
      <CursorGlow />
      <ConfettiCanvas ref={confettiRef} />

      {/* Sticky Glass Navbar */}
      <Navbar onOpenCommandPalette={() => setCommandPaletteOpen(true)} />

      {/* Command Palette Modal */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
      />

      {/* Main Content Viewport */}
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ResearchSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <EducationSection />
        <AchievementsSection />
        <CertificationsSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onOpenCommandPalette={() => setCommandPaletteOpen(true)} />
    </div>
  );
};

export default App;
