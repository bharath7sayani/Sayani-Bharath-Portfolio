import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Award, Code, Sparkles } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/profileData';

export const AchievementsSection: React.FC = () => {
  const getAwardIcon = (iconName: string) => {
    switch (iconName) {
      case 'Trophy':
        return <Trophy className="w-6 h-6 text-[#F59E0B]" />;
      case 'Medal':
        return <Medal className="w-6 h-6 text-[#94A3B8]" />;
      case 'Award':
        return <Award className="w-6 h-6 text-[#7C3AED]" />;
      default:
        return <Code className="w-6 h-6 text-[#2563EB]" />;
    }
  };

  return (
    <section id="achievements" className="py-24 relative z-10 bg-[#090909]/60 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#7C3AED]/10 border border-[#7C3AED]/30 text-[#A78BFA] text-xs font-semibold uppercase tracking-wider mb-3">
            <Trophy className="w-3.5 h-3.5" />
            <span>Honors & Recognitions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white">
            Achievements & <span className="text-gradient-purple">Awards</span>
          </h2>
        </div>

        {/* Achievement Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-6 sm:p-8 border border-white/10 flex items-start gap-5 hover:border-[#7C3AED]/50 transition-all duration-300 group"
            >
              <div className="p-3 rounded-2xl bg-[#141414] border border-white/10 flex-shrink-0 group-hover:scale-110 transition-transform">
                {getAwardIcon(item.icon)}
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-mono text-[#737373]">{item.date}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#7C3AED]/20 border border-[#7C3AED]/40 text-[#A78BFA] text-[11px] font-bold">
                    {item.awardBadge}
                  </span>
                </div>

                <h3 className="text-xl font-heading font-bold text-white mb-1 group-hover:text-[#A78BFA] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-[#A78BFA] font-medium mb-3">{item.event}</p>

                <p className="text-xs text-[#B5B5B5] leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
