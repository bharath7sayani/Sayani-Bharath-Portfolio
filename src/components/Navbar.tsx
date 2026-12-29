import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Command, Menu, X } from 'lucide-react';
import { sound } from '../utils/audio';

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCommandPalette }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [soundOn, setSoundOn] = useState(sound.isEnabled());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'research', label: 'Research' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'achievements', label: 'Awards' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const scrollPosition = window.scrollY + 250;
      const sections = navItems.map((item) => document.getElementById(item.id));

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section) {
          if (scrollPosition >= section.offsetTop) {
            setActiveSection(navItems[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSoundToggle = () => {
    const newState = sound.toggleSound();
    setSoundOn(newState);
  };

  const handleNavClick = (id: string) => {
    sound.play('click');
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'glass-nav py-3 shadow-xl' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="text-2xl font-heading font-extrabold tracking-tight text-white flex items-center gap-1 group"
        >
          <span>SB</span>
          <span className="text-[#7C3AED] group-hover:animate-ping inline-block">.</span>
        </button>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8 bg-[#141414]/60 backdrop-blur-md px-6 py-2 rounded-full border border-white/10">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              onMouseEnter={() => sound.play('hover')}
              className={`text-sm font-medium transition-colors relative py-1 ${
                activeSection === item.id ? 'text-white' : 'text-[#B5B5B5] hover:text-white'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#7C3AED] to-[#2563EB] rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {/* Command Palette Trigger */}
          <button
            onClick={() => {
              sound.play('click');
              onOpenCommandPalette();
            }}
            onMouseEnter={() => sound.play('hover')}
            className="hidden sm:flex items-center gap-2 text-xs font-mono text-[#B5B5B5] bg-[#141414] hover:bg-[#1A1A1A] border border-white/10 hover:border-[#7C3AED]/50 px-3 py-1.5 rounded-lg transition-all"
            title="Open Command Palette (Ctrl+K)"
          >
            <Command className="w-3.5 h-3.5 text-[#7C3AED]" />
            <span>Search</span>
            <kbd className="bg-[#262626] text-white px-1.5 py-0.5 rounded text-[10px]">Ctrl+K</kbd>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={handleSoundToggle}
            className="w-10 h-10 rounded-full bg-[#141414] hover:bg-[#1A1A1A] border border-white/10 hover:border-[#7C3AED]/50 flex items-center justify-center text-[#B5B5B5] hover:text-white transition-all"
            title={soundOn ? 'Disable Sound Interactions' : 'Enable Sound Interactions'}
          >
            {soundOn ? <Volume2 className="w-4 h-4 text-[#7C3AED]" /> : <VolumeX className="w-4 h-4 text-[#737373]" />}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => {
              sound.play('click');
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="lg:hidden w-10 h-10 rounded-full bg-[#141414] border border-white/10 flex items-center justify-center text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[65px] bg-[#090909]/95 backdrop-blur-2xl border-b border-white/10 p-6 flex flex-col gap-4 animate-in slide-in-from-top duration-200">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-left text-lg font-medium py-2 px-4 rounded-xl transition-all ${
                activeSection === item.id
                  ? 'bg-[#7C3AED]/20 text-white font-semibold border-l-4 border-[#7C3AED]'
                  : 'text-[#B5B5B5] hover:text-white hover:bg-white/5'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenCommandPalette();
            }}
            className="mt-2 text-left text-sm text-[#B5B5B5] bg-[#141414] border border-white/10 p-3 rounded-xl flex items-center gap-2"
          >
            <Command className="w-4 h-4 text-[#7C3AED]" />
            <span>Open Command Palette (Ctrl+K)</span>
          </button>
        </div>
      )}
    </nav>
  );
};
