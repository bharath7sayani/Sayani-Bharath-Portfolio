import React from 'react';
import { motion } from 'framer-motion';
import { User, Award, BookOpen, GraduationCap, Github } from 'lucide-react';
import { PROFILE } from '../data/profileData';

export const AboutSection: React.FC = () => {
  // Generate simulated GitHub contribution matrix (52 weeks x 7 days)
  const generateContributionCells = () => {
    const cells = [];
    const levels = ['bg-[#1A1A1A]', 'bg-[#7C3AED]/30', 'bg-[#7C3AED]/60', 'bg-[#7C3AED]', 'bg-[#A78BFA]'];
    for (let i = 0; i < 140; i++) {
      const levelIndex = Math.floor(Math.random() * (i % 3 === 0 ? 5 : 3));
      cells.push(levels[levelIndex]);
    }
    return cells;
  };

  const contributions = generateContributionCells();

  return (
    <section id="about" className="py-24 relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#7C3AED]/10 border border-[#7C3AED]/30 text-[#A78BFA] text-xs font-semibold uppercase tracking-wider mb-3">
            <User className="w-3.5 h-3.5" />
            <span>Personal Biography</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white">
            About <span className="text-gradient-purple">Me</span>
          </h2>
        </div>

        {/* Top Grid: Bio & Key Focus */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Left Bio Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass-card p-8 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-xl font-heading font-bold text-white mb-4 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-[#7C3AED]" />
                <span>Academic & Engineering Trajectory</span>
              </h3>
              <p className="text-[#B5B5B5] leading-relaxed mb-4">
                I am a B.Tech Computer Science and Engineering student at{' '}
                <strong className="text-white">{PROFILE.institution}</strong> (2024–2028) in{' '}
                <strong className="text-white">{PROFILE.location}</strong>, maintaining a{' '}
                <strong className="text-[#A78BFA]">CGPA of {PROFILE.cgpa}</strong> with a strong foundation in Java,
                object-oriented programming, data structures and algorithms, and SQL and relational databases.
              </p>
              <p className="text-[#B5B5B5] leading-relaxed">
                I have built an automated real-time monitoring system at NIT Trichy and a Python log-summarization
                automation tool integrating an LLM API with Git and GitHub Actions CI. Experienced in testing,
                debugging, and teamwork, with working knowledge of Microsoft Azure and cloud fundamentals, I am
                seeking a Technology Internship to build reliable enterprise solutions.
              </p>
            </div>

            {/* Quick Badges */}
            <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-white/10">
              <span className="px-3 py-1 rounded-lg bg-[#1A1A1A] border border-white/10 text-xs font-medium text-white">
                Java & OOPS
              </span>
              <span className="px-3 py-1 rounded-lg bg-[#1A1A1A] border border-white/10 text-xs font-medium text-white">
                DSA & SQL / DBMS
              </span>
              <span className="px-3 py-1 rounded-lg bg-[#1A1A1A] border border-white/10 text-xs font-medium text-white">
                Python & LLM APIs
              </span>
              <span className="px-3 py-1 rounded-lg bg-[#1A1A1A] border border-white/10 text-xs font-medium text-white">
                GitHub Actions CI
              </span>
              <span className="px-3 py-1 rounded-lg bg-[#1A1A1A] border border-white/10 text-xs font-medium text-white">
                Azure & Cloud Basics
              </span>
              <span className="px-3 py-1 rounded-lg bg-[#1A1A1A] border border-white/10 text-xs font-medium text-white">
                Explainable AI & IoT
              </span>
            </div>
          </motion.div>

          {/* Right Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 grid grid-cols-2 gap-4"
          >
            {PROFILE.stats.map((stat, idx) => (
              <div
                key={idx}
                className="glass-card p-6 flex flex-col justify-center items-center text-center hover:scale-[1.02] transition-transform"
              >
                <span className="text-3xl sm:text-4xl font-heading font-extrabold text-gradient-purple mb-2">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm text-[#B5B5B5] font-medium">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* GitHub Contribution Simulation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-6 sm:p-8"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Github className="w-5 h-5 text-[#7C3AED]" />
              <h4 className="text-sm font-heading font-bold text-white uppercase tracking-wider">
                Research & Code Activity (GitHub)
              </h4>
            </div>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#A78BFA] hover:underline"
            >
              @bharath7sayani
            </a>
          </div>

          {/* Grid Cells */}
          <div className="grid grid-cols-20 sm:grid-cols-28 gap-1.5 overflow-x-auto py-2">
            {contributions.map((colorClass, idx) => (
              <div
                key={idx}
                className={`w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-sm ${colorClass} transition-colors hover:border hover:border-white`}
                title={`Activity day ${idx + 1}`}
              />
            ))}
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#737373] mt-2">
            <span>2024–2026 Commit Activity</span>
            <div className="flex items-center gap-1.5">
              <span>Less</span>
              <div className="w-2.5 h-2.5 rounded-sm bg-[#1A1A1A]" />
              <div className="w-2.5 h-2.5 rounded-sm bg-[#7C3AED]/40" />
              <div className="w-2.5 h-2.5 rounded-sm bg-[#7C3AED]" />
              <span>More</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
