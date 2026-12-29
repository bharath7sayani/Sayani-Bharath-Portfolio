import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Building2, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/profileData';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative z-10 border-t border-white/5">
      <div className="max-w-5xl mx-auto px-6">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#7C3AED]/10 border border-[#7C3AED]/30 text-[#A78BFA] text-xs font-semibold uppercase tracking-wider mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Milestones</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white">
            Professional <span className="text-gradient-purple">Experience</span>
          </h2>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l-2 border-white/10 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative group"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-5 h-5 rounded-full bg-[#090909] border-2 border-[#7C3AED] group-hover:scale-125 group-hover:bg-[#7C3AED] transition-all duration-300 shadow-[0_0_15px_rgba(124,58,237,0.5)]" />

              {/* Glass Card Content */}
              <div className="glass-card p-6 sm:p-8 border border-white/10 group-hover:border-[#7C3AED]/50 transition-all duration-300">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#7C3AED]/10 text-[#A78BFA] text-xs font-mono font-semibold">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{exp.period}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#737373]">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{exp.location}</span>
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-heading font-bold text-white mb-1">{exp.role}</h3>

                <div className="flex items-center gap-2 text-sm text-[#A78BFA] font-medium mb-4">
                  <Building2 className="w-4 h-4 text-[#7C3AED]" />
                  <span>{exp.company}</span>
                </div>

                {/* Description List */}
                <ul className="space-y-2 mb-6">
                  {exp.description.map((item, dIdx) => (
                    <li key={dIdx} className="text-sm text-[#B5B5B5] leading-relaxed flex items-start gap-2">
                      <span className="text-[#7C3AED] mt-1.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                  {exp.techStack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 rounded-lg bg-[#1A1A1A] border border-white/10 text-xs font-mono text-[#B5B5B5]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
