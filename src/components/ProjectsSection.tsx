import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Github, ExternalLink, Cpu, Eye, Layers, Sparkles } from 'lucide-react';
import { PROJECTS } from '../data/profileData';
import { Project } from '../types';
import { sound } from '../utils/audio';

export const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'ai' | 'robotics'>('all');

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'ai', label: 'AI, LLMs & Automation' },
    { id: 'robotics', label: 'Robotics & Hardware' },
  ];

  const filteredProjects = PROJECTS.filter((p) => {
    if (filter === 'all') return true;
    return p.category === filter;
  });

  return (
    <section id="projects" className="py-24 relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#7C3AED]/10 border border-[#7C3AED]/30 text-[#A78BFA] text-xs font-semibold uppercase tracking-wider mb-3">
            <Code className="w-3.5 h-3.5" />
            <span>Engineering Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white">
            Featured <span className="text-gradient-purple">Projects</span>
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-2xl bg-[#141414] border border-white/10 gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  sound.play('click');
                  setFilter(cat.id as 'all' | 'ai' | 'robotics');
                }}
                onMouseEnter={() => sound.play('hover')}
                className={`px-5 py-2.5 rounded-xl font-heading font-semibold text-xs sm:text-sm transition-all ${
                  filter === cat.id
                    ? 'bg-[#7C3AED] text-white shadow-[0_0_20px_rgba(124,58,237,0.4)]'
                    : 'text-[#B5B5B5] hover:text-white hover:bg-white/5'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="glass-card p-6 sm:p-8 border border-white/10 flex flex-col justify-between group hover:-translate-y-2 transition-all duration-300 relative overflow-hidden"
              >
                {/* Top Banner Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#7C3AED]/15 border border-[#7C3AED]/40 flex items-center justify-center text-[#A78BFA] group-hover:scale-110 transition-transform">
                    {project.category === 'ai' ? <Eye className="w-6 h-6" /> : <Cpu className="w-6 h-6" />}
                  </div>

                  {(project.badge || project.featured) && (
                    <span className="px-3 py-1 rounded-full bg-[#7C3AED]/20 border border-[#7C3AED]/40 text-[#A78BFA] text-[11px] font-bold uppercase tracking-wider">
                      {project.badge ?? 'Featured'}
                    </span>
                  )}
                </div>

                {/* Title & Short Description */}
                <div>
                  <h3 className="text-2xl font-heading font-extrabold text-white mb-3 group-hover:text-[#A78BFA] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#B5B5B5] mb-6 leading-relaxed">{project.shortDesc}</p>

                  {/* Problem & Solution Accordion Info */}
                  <div className="space-y-3 mb-6 bg-[#090909]/80 p-4 rounded-xl border border-white/5 text-xs">
                    <div>
                      <strong className="text-white">Problem Statement: </strong>
                      <span className="text-[#B5B5B5]">{project.problem}</span>
                    </div>
                    <div>
                      <strong className="text-[#A78BFA]">Engineering Solution: </strong>
                      <span className="text-[#B5B5B5]">{project.solution}</span>
                    </div>
                  </div>
                </div>

                {/* Tech Stack & Links */}
                <div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg bg-[#1A1A1A] border border-white/10 text-xs font-mono text-[#B5B5B5]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => sound.play('click')}
                      onMouseEnter={() => sound.play('hover')}
                      className="inline-flex items-center gap-2 text-xs font-heading font-bold text-white hover:text-[#A78BFA] transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>Code Repository</span>
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => sound.play('click')}
                        onMouseEnter={() => sound.play('hover')}
                        className="inline-flex items-center gap-2 text-xs font-heading font-bold text-[#A78BFA] hover:text-white transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
