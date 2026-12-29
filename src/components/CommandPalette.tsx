import React, { useState, useEffect } from 'react';
import { Search, FileText, Award, Code, BookOpen, User, Mail, X } from 'lucide-react';
import { sound } from '../utils/audio';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const commands = [
    { id: 'home', label: 'Home - Hero Overview', icon: User, group: 'Navigation' },
    { id: 'about', label: 'About Me & Education', icon: User, group: 'Navigation' },
    { id: 'research', label: 'Research Papers & Publications', icon: BookOpen, group: 'Key Highlight' },
    { id: 'projects', label: 'Featured Projects', icon: Code, group: 'Navigation' },
    { id: 'skills', label: 'Technical Skills Matrix', icon: Code, group: 'Navigation' },
    { id: 'experience', label: 'Experience & Internships', icon: FileText, group: 'Navigation' },
    { id: 'achievements', label: 'Awards & Honors', icon: Award, group: 'Navigation' },
    { id: 'contact', label: 'Contact & Collaboration', icon: Mail, group: 'Navigation' },
  ];

  const filtered = commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          sound.play('whoosh');
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSelect = (id: string) => {
    sound.play('click');
    onClose();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100000] flex items-start justify-center pt-24 px-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="w-full max-w-xl bg-[#141414] border border-white/10 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header */}
        <div className="flex items-center px-4 border-b border-white/10">
          <Search className="w-5 h-5 text-[#7C3AED]" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Type to search sections..."
            className="w-full bg-transparent px-4 py-4 text-white text-base focus:outline-none placeholder-[#737373]"
            autoFocus
          />
          <button onClick={onClose} className="text-[#737373] hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-[#737373] text-sm">No matching sections found.</div>
          ) : (
            filtered.map((item, index) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelect(item.id)}
                  onMouseEnter={() => {
                    setSelectedIndex(index);
                    sound.play('hover');
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
                    selectedIndex === index ? 'bg-[#7C3AED]/20 text-white border border-[#7C3AED]/40' : 'text-[#B5B5B5] hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4 text-[#7C3AED]" />
                  <span className="text-sm font-medium flex-1">{item.label}</span>
                  <span className="text-[10px] uppercase font-mono text-[#737373] bg-[#090909] px-2 py-0.5 rounded border border-white/5">
                    {item.group}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-3 bg-[#090909] border-t border-white/5 flex items-center justify-between text-xs text-[#737373]">
          <span>Use keyboard to navigate</span>
          <span className="font-mono">ESC to close</span>
        </div>
      </div>
    </div>
  );
};
