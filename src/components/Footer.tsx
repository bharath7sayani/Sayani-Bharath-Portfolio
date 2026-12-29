import React, { useEffect, useState } from 'react';
import { ArrowUp, Eye, Command } from 'lucide-react';
import { sound } from '../utils/audio';

interface FooterProps {
  onOpenCommandPalette: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenCommandPalette }) => {
  const [visitorCount, setVisitorCount] = useState(148);

  useEffect(() => {
    let count = parseInt(localStorage.getItem('portfolio_visitor_views') || '148', 10);
    if (!sessionStorage.getItem('session_viewed')) {
      count += 1;
      localStorage.setItem('portfolio_visitor_views', count.toString());
      sessionStorage.setItem('session_viewed', 'true');
    }
    setVisitorCount(count);
  }, []);

  const scrollToTop = () => {
    sound.play('click');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-white/5 relative z-10 bg-[#090909]">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand Logo & Copyright */}
        <div className="flex flex-col items-center md:items-start gap-1 text-center md:text-left">
          <div className="text-xl font-heading font-extrabold text-white">
            Sayani Bharath<span className="text-[#7C3AED]">.</span>
          </div>
          <p className="text-xs text-[#737373]">
            © {new Date().getFullYear()} Sayani Bharath. B.Tech CSE • Technology Intern Candidate Portfolio.
          </p>
        </div>

        {/* Center: Live Visitor Counter & Shortcuts */}
        <div className="flex items-center gap-4 text-xs font-mono text-[#B5B5B5] bg-[#141414] border border-white/10 px-4 py-2 rounded-full">
          <div className="flex items-center gap-1.5 text-emerald-400">
            <Eye className="w-3.5 h-3.5" />
            <span>{visitorCount.toLocaleString()} views</span>
          </div>
          <span className="text-white/20">|</span>
          <button
            onClick={() => {
              sound.play('click');
              onOpenCommandPalette();
            }}
            className="flex items-center gap-1 hover:text-white transition-colors"
          >
            <Command className="w-3 h-3 text-[#7C3AED]" />
            <span>Ctrl+K</span>
          </button>
        </div>

        {/* Right: Back to Top */}
        <button
          onClick={scrollToTop}
          onMouseEnter={() => sound.play('hover')}
          className="w-10 h-10 rounded-full bg-[#141414] border border-white/10 hover:border-[#7C3AED] hover:bg-[#7C3AED] hover:text-white text-[#B5B5B5] flex items-center justify-center transition-all shadow-[0_0_15px_rgba(0,0,0,0.5)]"
          title="Scroll to Top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
};
