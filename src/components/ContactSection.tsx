import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, Phone, MapPin, Linkedin, Github, CheckCircle2 } from 'lucide-react';
import { PROFILE } from '../data/profileData';
import { sound } from '../utils/audio';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !subject || !message) {
      setErrorMsg('Please complete all form fields before submitting.');
      return;
    }

    setErrorMsg('');
    sound.play('success');

    // Trigger confetti
    if ((window as unknown as { triggerConfetti: () => void }).triggerConfetti) {
      (window as unknown as { triggerConfetti: () => void }).triggerConfetti();
    }

    // Launch mailto
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    )}`;
    window.location.href = mailtoUrl;

    setSubmitted(true);
    setTimeout(() => {
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setSubmitted(false);
    }, 5000);
  };

  return (
    <section id="contact" className="py-24 relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#7C3AED]/10 border border-[#7C3AED]/30 text-[#A78BFA] text-xs font-semibold uppercase tracking-wider mb-3">
            <Mail className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white">
            Contact & <span className="text-gradient-purple">Collaboration</span>
          </h2>
          <p className="text-[#B5B5B5] max-w-xl mt-4 text-sm sm:text-base">
            Seeking a Technology Internship to build reliable enterprise solutions. Open to Software Engineering, AI/LLM Automation, and Research collaborations.
          </p>
        </div>

        {/* Main Grid: Form & Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass-card p-6 sm:p-10 border border-white/10"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-heading font-bold text-white uppercase tracking-wider mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full bg-[#090909] border border-white/10 focus:border-[#7C3AED] rounded-xl px-4 py-3 text-sm text-white placeholder-[#737373] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-heading font-bold text-white uppercase tracking-wider mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="w-full bg-[#090909] border border-white/10 focus:border-[#7C3AED] rounded-xl px-4 py-3 text-sm text-white placeholder-[#737373] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-heading font-bold text-white uppercase tracking-wider mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Technology Internship / Technical Inquiry"
                  className="w-full bg-[#090909] border border-white/10 focus:border-[#7C3AED] rounded-xl px-4 py-3 text-sm text-white placeholder-[#737373] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-heading font-bold text-white uppercase tracking-wider mb-2">
                  Message
                </label>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your team or project opportunity..."
                  className="w-full bg-[#090909] border border-white/10 focus:border-[#7C3AED] rounded-xl px-4 py-3 text-sm text-white placeholder-[#737373] focus:outline-none transition-colors resize-none"
                />
              </div>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-medium">
                  {errorMsg}
                </div>
              )}

              {submitted && (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Opening your email client... Thank you for reaching out!</span>
                </div>
              )}

              <button
                type="submit"
                onClick={() => sound.play('click')}
                onMouseEnter={() => sound.play('hover')}
                className="w-full py-4 rounded-xl font-heading font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#2563EB] shadow-[0_10px_25px_rgba(124,58,237,0.3)] hover:shadow-[0_15px_35px_rgba(124,58,237,0.5)] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          </motion.div>

          {/* Contact Cards Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-4"
          >
            <a
              href={`mailto:${PROFILE.email}`}
              className="glass-card p-6 border border-white/10 flex items-center gap-4 hover:border-[#7C3AED]/50 transition-all block group"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#7C3AED]/15 border border-[#7C3AED]/40 flex items-center justify-center text-[#7C3AED] group-hover:scale-110 transition-transform">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-[#737373] block uppercase tracking-wider font-mono">Email Address</span>
                <span className="text-sm font-heading font-bold text-white group-hover:text-[#A78BFA] transition-colors">
                  {PROFILE.email}
                </span>
              </div>
            </a>

            <a
              href={`tel:${PROFILE.phone}`}
              className="glass-card p-6 border border-white/10 flex items-center gap-4 hover:border-[#7C3AED]/50 transition-all block group"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#2563EB]/15 border border-[#2563EB]/40 flex items-center justify-center text-[#2563EB] group-hover:scale-110 transition-transform">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-[#737373] block uppercase tracking-wider font-mono">Phone Contact</span>
                <span className="text-sm font-heading font-bold text-white group-hover:text-[#A78BFA] transition-colors">
                  {PROFILE.phone}
                </span>
              </div>
            </a>

            <div className="glass-card p-6 border border-white/10 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#06B6D4]/15 border border-[#06B6D4]/40 flex items-center justify-center text-[#06B6D4]">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-[#737373] block uppercase tracking-wider font-mono">Location</span>
                <span className="text-sm font-heading font-bold text-white">{PROFILE.location}</span>
              </div>
            </div>

            <div className="flex gap-4 pt-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 glass-card p-4 text-center border border-white/10 text-xs font-heading font-bold text-white hover:border-[#7C3AED] transition-all flex items-center justify-center gap-2"
              >
                <Github className="w-4 h-4 text-[#7C3AED]" />
                <span>GitHub Profile</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 glass-card p-4 text-center border border-white/10 text-xs font-heading font-bold text-white hover:border-[#2563EB] transition-all flex items-center justify-center gap-2"
              >
                <Linkedin className="w-4 h-4 text-[#2563EB]" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
