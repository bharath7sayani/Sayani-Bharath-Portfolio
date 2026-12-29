import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Trophy, FileText, Copy, Check, ExternalLink, Download, Sparkles, Layers, Activity } from 'lucide-react';
import { RESEARCH_PAPERS } from '../data/profileData';
import { ResearchPaper } from '../types';
import { sound } from '../utils/audio';

export const ResearchSection: React.FC = () => {
  const [selectedBibtex, setSelectedBibtex] = useState<ResearchPaper | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyBibtex = (text: string) => {
    sound.play('success');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="research" className="py-24 relative z-10 bg-[#090909]/60 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#7C3AED]/10 border border-[#7C3AED]/30 text-[#A78BFA] text-xs font-semibold uppercase tracking-wider mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Academic & Medical AI Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white">
            Research <span className="text-gradient-purple">Publications</span>
          </h2>
          <p className="text-[#B5B5B5] max-w-2xl mt-4 text-sm sm:text-base">
            Original research in deep vision transformer architectures, custom activation formulations, and explainable medical imaging diagnostics.
          </p>
        </div>

        {/* Research Papers Showcase Cards */}
        <div className="flex flex-col gap-10">
          {RESEARCH_PAPERS.map((paper, idx) => (
            <motion.div
              key={paper.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="glass-card p-6 sm:p-10 border border-white/10 relative overflow-hidden"
            >
              {/* Top Bar: Journal & Award Badge */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-white/10">
                <div className="flex items-center gap-2 text-xs font-mono text-[#A78BFA]">
                  <BookOpen className="w-4 h-4 text-[#7C3AED]" />
                  <span>{paper.journal}</span>
                  <span className="text-[#737373]">• {paper.date}</span>
                </div>

                {paper.badge && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-[#F59E0B] text-xs font-bold shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                    <Trophy className="w-3.5 h-3.5" />
                    <span>{paper.badge}</span>
                  </span>
                )}
              </div>

              {/* Title */}
              <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-white mb-4 leading-tight">
                {paper.title}
              </h3>

              {/* Abstract */}
              <p className="text-[#B5B5B5] leading-relaxed mb-6 text-sm sm:text-base">
                <strong className="text-white">Abstract: </strong>
                {paper.abstract}
              </p>

              {/* Grid: Architecture & Contribution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-[#141414]/90 p-5 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-2 text-xs font-heading font-bold text-[#A78BFA] uppercase tracking-wider mb-2">
                    <Layers className="w-4 h-4 text-[#7C3AED]" />
                    <span>Model Architecture</span>
                  </div>
                  <p className="text-sm text-white font-medium">{paper.architecture}</p>
                  <p className="text-xs text-[#737373] mt-1">Focus: {paper.focusArea}</p>
                </div>

                <div className="bg-[#141414]/90 p-5 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-2 text-xs font-heading font-bold text-[#A78BFA] uppercase tracking-wider mb-2">
                    <Sparkles className="w-4 h-4 text-[#2563EB]" />
                    <span>Key Research Contribution</span>
                  </div>
                  <p className="text-xs text-[#B5B5B5] leading-relaxed">{paper.contribution}</p>
                </div>
              </div>

              {/* Publication & Recognition Details */}
              <div className="flex flex-wrap items-center justify-between gap-6 bg-[#090909]/80 p-5 rounded-2xl border border-white/10 mb-8">
                <div className="flex items-center gap-2 text-xs font-heading font-bold text-white uppercase tracking-wider">
                  <Activity className="w-4 h-4 text-[#10B981]" />
                  <span>Publication Highlights</span>
                </div>
                <div className="flex flex-wrap gap-6">
                  {paper.highlights.map((m, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="text-xs text-[#737373]">{m.label}:</span>
                      <span className="text-sm font-heading font-bold text-gradient-purple">{m.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={paper.pdfUrl}
                  download
                  onClick={() => sound.play('click')}
                  onMouseEnter={() => sound.play('hover')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-heading font-semibold text-xs sm:text-sm text-white bg-[#7C3AED] hover:bg-[#6D28D9] transition-all shadow-[0_0_15px_rgba(124,58,237,0.3)]"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </a>

                <button
                  onClick={() => {
                    sound.play('click');
                    setSelectedBibtex(paper);
                  }}
                  onMouseEnter={() => sound.play('hover')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-heading font-semibold text-xs sm:text-sm text-white bg-[#141414] border border-white/10 hover:border-[#7C3AED] hover:bg-[#1A1A1A] transition-all"
                >
                  <FileText className="w-4 h-4 text-[#7C3AED]" />
                  <span>Cite BibTeX</span>
                </button>

                {paper.githubUrl && (
                  <a
                    href={paper.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sound.play('click')}
                    onMouseEnter={() => sound.play('hover')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-heading font-semibold text-xs sm:text-sm text-[#B5B5B5] hover:text-white transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* BibTeX Modal Popup */}
      <AnimatePresence>
        {selectedBibtex && (
          <div className="fixed inset-0 z-[100000] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-2xl bg-[#141414] border border-white/10 rounded-2xl p-6 shadow-2xl relative"
            >
              <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-4">
                <h4 className="text-lg font-heading font-bold text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#7C3AED]" />
                  <span>BibTeX Citation</span>
                </h4>
                <button
                  onClick={() => setSelectedBibtex(null)}
                  className="text-[#737373] hover:text-white p-1 rounded-lg"
                >
                  ✕
                </button>
              </div>

              <pre className="bg-[#090909] p-4 rounded-xl text-xs font-mono text-[#A78BFA] overflow-x-auto border border-white/5 mb-6">
                {selectedBibtex.bibtex}
              </pre>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => handleCopyBibtex(selectedBibtex.bibtex)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-heading font-semibold text-sm text-white bg-[#7C3AED] hover:bg-[#6D28D9] transition-all"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied to Clipboard!' : 'Copy BibTeX'}</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
