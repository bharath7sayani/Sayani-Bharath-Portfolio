import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, ShieldCheck, FileDown } from 'lucide-react';
import { CERTIFICATIONS, PROFILE } from '../data/profileData';

export const CertificationsSection: React.FC = () => {
  return (
    <section className="py-16 relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        {/* Resume & Technology Internship Readiness Banner */}
        <div className="glass-card p-8 border border-white/10 mb-8 flex flex-col md:flex-row items-center justify-between gap-8 bg-gradient-to-r from-[#141414] via-[#141414] to-[#7C3AED]/10">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-[#7C3AED]/20 border-2 border-[#7C3AED] flex items-center justify-center flex-shrink-0 shadow-[0_0_30px_rgba(124,58,237,0.4)]">
              <span className="text-xl font-heading font-extrabold text-gradient-purple">
                {PROFILE.cgpaShort}
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-heading font-bold text-[#A78BFA] uppercase tracking-wider mb-1">
                <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                <span>Technology Intern Candidate • B.Tech CSE</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-white mb-1">
                Ready for Software & AI Engineering Internships
              </h3>
              <p className="text-xs sm:text-sm text-[#B5B5B5]">
                Strong foundation in Java, OOPS, DSA, SQL/DBMS, Python LLM APIs, GitHub Actions CI, testing & debugging, and Azure cloud fundamentals.
              </p>
            </div>
          </div>

          <a
            href="assets/resume.pdf"
            download="Sayani_Bharath_Resume.pdf"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-heading font-semibold text-xs sm:text-sm text-white bg-[#7C3AED] hover:bg-[#6D28D9] transition-all shadow-[0_0_20px_rgba(124,58,237,0.3)] whitespace-nowrap"
          >
            <FileDown className="w-4 h-4" />
            <span>Download Resume PDF</span>
          </a>
        </div>

        {/* Certifications List (rendered when entries exist) */}
        {CERTIFICATIONS.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {CERTIFICATIONS.map((cert) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="glass-card p-6 border border-white/10 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-[#141414] border border-white/10 text-[#7C3AED]">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-heading font-bold text-white">{cert.name}</h4>
                    <p className="text-xs text-[#A78BFA]">
                      {cert.issuer} • {cert.date}
                    </p>
                  </div>
                </div>

                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-[#141414] border border-white/10 text-[#B5B5B5] hover:text-white hover:border-[#7C3AED] transition-all"
                  title="Verify Certification"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
