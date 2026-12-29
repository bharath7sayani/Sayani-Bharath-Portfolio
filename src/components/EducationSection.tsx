import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen, CheckCircle2 } from 'lucide-react';
import { EDUCATION } from '../data/profileData';

export const EducationSection: React.FC = () => {
  return (
    <section className="py-16 relative z-10 border-t border-white/5">
      <div className="max-w-5xl mx-auto px-6">
        {EDUCATION.map((edu, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card p-8 border border-white/10 relative overflow-hidden"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#7C3AED]/15 border border-[#7C3AED]/40 flex items-center justify-center text-[#7C3AED]">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-heading font-extrabold text-white">{edu.degree}</h3>
                  <p className="text-sm text-[#A78BFA]">
                    {edu.institution} • {edu.location}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-mono text-[#737373] block">{edu.period}</span>
                <span className="inline-block mt-1 px-3 py-1 rounded-full bg-[#7C3AED]/20 border border-[#7C3AED]/40 text-[#A78BFA] font-heading font-bold text-sm">
                  CGPA: {edu.cgpa}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-xs font-heading font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#7C3AED]" />
                  <span>Relevant Coursework</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {edu.coursework.map((course, cIdx) => (
                    <span
                      key={cIdx}
                      className="px-3 py-1 rounded-lg bg-[#1A1A1A] border border-white/10 text-xs text-[#B5B5B5]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-heading font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#2563EB]" />
                  <span>Academic Highlights</span>
                </h4>
                <ul className="space-y-2 text-xs text-[#B5B5B5]">
                  {edu.highlights.map((item, hIdx) => (
                    <li key={hIdx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
