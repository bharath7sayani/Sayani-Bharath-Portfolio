import React from 'react';
import { motion } from 'framer-motion';
import {
  Brain,
  Code,
  Cpu,
  Sparkles,
  Layers,
  Database,
  Cloud,
  Plug,
  Wrench,
  Users,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/profileData';
import { sound } from '../utils/audio';

export const SkillsSection: React.FC = () => {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code':
        return <Code className="w-5 h-5 text-[#2563EB]" />;
      case 'Layers':
        return <Layers className="w-5 h-5 text-[#7C3AED]" />;
      case 'Database':
        return <Database className="w-5 h-5 text-[#06B6D4]" />;
      case 'Cloud':
        return <Cloud className="w-5 h-5 text-[#38BDF8]" />;
      case 'Plug':
        return <Plug className="w-5 h-5 text-[#10B981]" />;
      case 'Wrench':
        return <Wrench className="w-5 h-5 text-[#F59E0B]" />;
      case 'Brain':
        return <Brain className="w-5 h-5 text-[#A78BFA]" />;
      case 'Users':
        return <Users className="w-5 h-5 text-[#EC4899]" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-[#F59E0B]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#7C3AED]" />;
    }
  };

  return (
    <section id="skills" className="py-24 relative z-10 bg-[#090909]/60 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#7C3AED]/10 border border-[#7C3AED]/30 text-[#A78BFA] text-xs font-semibold uppercase tracking-wider mb-3">
            <Brain className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white">
            Technical <span className="text-gradient-purple">Skills</span>
          </h2>
          <p className="text-[#B5B5B5] max-w-2xl mt-4 text-sm sm:text-base">
            Core software engineering, databases, cloud fundamentals, API integration, CI/CD testing, and AI/ML capabilities.
          </p>
        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              onMouseEnter={() => sound.play('hover')}
              className="glass-card p-6 sm:p-7 border border-white/10 relative overflow-hidden group hover:border-[#7C3AED]/50 transition-all duration-300"
            >
              {/* Category Title */}
              <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/10">
                <div className="p-2.5 rounded-xl bg-[#141414] border border-white/10">
                  {getCategoryIcon(category.icon)}
                </div>
                <h3 className="text-lg sm:text-xl font-heading font-bold text-white group-hover:text-[#A78BFA] transition-colors">
                  {category.title}
                </h3>
              </div>

              {/* Skills Chips */}
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#090909]/90 border border-white/10 hover:border-[#7C3AED]/50 text-xs sm:text-sm font-medium text-white transition-colors"
                  >
                    <span>{skill.name}</span>
                    {skill.tag && (
                      <span className="text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#7C3AED]/15 text-[#A78BFA] border border-[#7C3AED]/30">
                        {skill.tag}
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
