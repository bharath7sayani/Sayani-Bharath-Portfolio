import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Rocket, FileDown, Mail, Linkedin, Github, Trophy, Cpu, GraduationCap, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/profileData';
import { sound } from '../utils/audio';

export const HeroSection: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = PROFILE.roles[roleIndex];
    let timer: NodeJS.Timeout;

    if (isDeleting) {
      if (displayedRole.length > 0) {
        timer = setTimeout(() => {
          setDisplayedRole(currentRole.substring(0, displayedRole.length - 1));
        }, 35);
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
      }
    } else {
      if (displayedRole.length < currentRole.length) {
        timer = setTimeout(() => {
          setDisplayedRole(currentRole.substring(0, displayedRole.length + 1));
        }, 70);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 2200);
      }
    }

    return () => clearTimeout(timer);
  }, [displayedRole, isDeleting, roleIndex]);

  const handleDownloadResume = () => {
    sound.play('success');
    if ((window as unknown as { triggerConfetti: () => void }).triggerConfetti) {
      (window as unknown as { triggerConfetti: () => void }).triggerConfetti();
    }
  };

  return (
    <section id="home" className="min-h-screen pt-32 pb-20 flex items-center justify-center relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        {/* Left Side: Typography & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          {/* Greeting Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#7C3AED]/10 border border-[#7C3AED]/30 text-[#A78BFA] text-xs sm:text-sm font-semibold mb-6 shadow-[0_0_20px_rgba(124,58,237,0.2)]">
            <Sparkles className="w-4 h-4 text-[#7C3AED]" />
            <span>{PROFILE.badge}</span>
          </div>

          {/* Name */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-heading font-extrabold tracking-tight text-white mb-4 leading-none">
            Sayani <span className="text-gradient-purple">Bharath</span>
          </h1>

          {/* Typing Role */}
          <div className="h-12 flex items-center mb-6">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-heading font-semibold text-[#B5B5B5]">
              <span className="text-white">{displayedRole}</span>
              <span className="animate-pulse text-[#7C3AED]">|</span>
            </h2>
          </div>

          {/* Concise Introduction */}
          <p className="text-base sm:text-lg text-[#B5B5B5] leading-relaxed max-w-2xl mb-8">
            {PROFILE.summaryQuote}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap gap-4 mb-10 w-full sm:w-auto">
            <a
              href="#research"
              onClick={() => sound.play('click')}
              onMouseEnter={() => sound.play('hover')}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-heading font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#2563EB] shadow-[0_10px_25px_rgba(124,58,237,0.3)] hover:shadow-[0_15px_35px_rgba(124,58,237,0.5)] hover:-translate-y-1 transition-all duration-300"
            >
              <Rocket className="w-5 h-5" />
              <span>Explore Research & Projects</span>
            </a>

            <a
              href="assets/resume.pdf"
              download="Sayani_Bharath_Resume.pdf"
              onClick={handleDownloadResume}
              onMouseEnter={() => sound.play('hover')}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-heading font-semibold text-white bg-[#141414] border border-white/10 hover:border-[#7C3AED] hover:bg-[#1A1A1A] hover:-translate-y-1 transition-all duration-300"
            >
              <FileDown className="w-5 h-5 text-[#7C3AED]" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Social Connections */}
          <div className="flex items-center gap-4">
            <span className="text-xs font-mono text-[#737373] uppercase tracking-wider">Connect:</span>
            <a
              href={`mailto:${PROFILE.email}`}
              onClick={() => sound.play('click')}
              onMouseEnter={() => sound.play('hover')}
              className="w-10 h-10 rounded-xl bg-[#141414] border border-white/10 flex items-center justify-center text-[#B5B5B5] hover:text-white hover:border-[#7C3AED] hover:bg-[#7C3AED]/20 transition-all"
              title="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.play('click')}
              onMouseEnter={() => sound.play('hover')}
              className="w-10 h-10 rounded-xl bg-[#141414] border border-white/10 flex items-center justify-center text-[#B5B5B5] hover:text-white hover:border-[#7C3AED] hover:bg-[#7C3AED]/20 transition-all"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.play('click')}
              onMouseEnter={() => sound.play('hover')}
              className="w-10 h-10 rounded-xl bg-[#141414] border border-white/10 flex items-center justify-center text-[#B5B5B5] hover:text-white hover:border-[#7C3AED] hover:bg-[#7C3AED]/20 transition-all"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>
        </motion.div>

        {/* Right Side: Photo Showcase with Aurora Ring & Floating Badges */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 flex justify-center relative"
        >
          {/* Aurora Radial Ring Glow */}
          <div className="absolute w-[360px] h-[360px] sm:w-[420px] sm:h-[420px] rounded-full bg-gradient-to-tr from-[#7C3AED]/40 via-[#2563EB]/30 to-[#06B6D4]/40 blur-3xl animate-aurora pointer-events-none" />

          {/* Main Integrated Photo Card */}
          <div className="relative w-[300px] h-[390px] sm:w-[340px] sm:h-[440px] rounded-3xl overflow-hidden glass-card border border-white/15 p-2 shadow-2xl group transition-all duration-500">
            <div className="relative w-full h-full rounded-2xl overflow-hidden">
              <img
                src="assets/profile.jpg"
                alt="Sayani Bharath"
                className="w-full h-full object-cover object-top contrast-[1.05] group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-transparent opacity-80" />
              
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#090909]/80 backdrop-blur-md border border-white/10">
                <p className="text-white font-heading font-semibold text-sm">Sayani Bharath</p>
                <p className="text-[#A78BFA] text-xs">SRM IST • {PROFILE.cgpaShort} CGPA</p>
              </div>
            </div>
          </div>

          {/* Floating Orbit Badges */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-4 -right-2 sm:right-4 z-20 px-4 py-2 rounded-2xl bg-[#141414]/90 backdrop-blur-md border border-[#7C3AED]/50 text-white text-xs font-semibold flex items-center gap-2 shadow-[0_10px_25px_rgba(0,0,0,0.5)]"
          >
            <Trophy className="w-4 h-4 text-[#F59E0B]" />
            <span>Best Paper Award</span>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute bottom-12 -left-4 sm:left-0 z-20 px-4 py-2 rounded-2xl bg-[#141414]/90 backdrop-blur-md border border-[#2563EB]/50 text-white text-xs font-semibold flex items-center gap-2 shadow-[0_10px_25px_rgba(0,0,0,0.5)]"
          >
            <Cpu className="w-4 h-4 text-[#06B6D4]" />
            <span>NIT Trichy Intern</span>
          </motion.div>

          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            className="absolute -bottom-4 right-6 z-20 px-4 py-2 rounded-2xl bg-[#141414]/90 backdrop-blur-md border border-white/20 text-white text-xs font-semibold flex items-center gap-2 shadow-[0_10px_25px_rgba(0,0,0,0.5)]"
          >
            <GraduationCap className="w-4 h-4 text-[#7C3AED]" />
            <span>{PROFILE.cgpaShort} CGPA</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
