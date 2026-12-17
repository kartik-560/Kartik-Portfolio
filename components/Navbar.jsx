'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_ITEMS = [
  { href: '#about', label: 'ABOUT', id: 'about' },
  { href: '#projects', label: 'PROJECTS', id: 'projects' },
  { href: '#contact', label: 'CONTACT', id: 'contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isDarkStudio, setIsDarkStudio] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const aboutEl = document.getElementById('about');
      const projectsEl = document.getElementById('projects');
      const contactEl = document.getElementById('contact');

      const viewportMid = window.innerHeight * 0.45;

      // Determine if we are inside the Matte Obsidian Studio (Act 2 & 3)
      if (aboutEl) {
        const aboutRect = aboutEl.getBoundingClientRect();
        const projectsRect = projectsEl?.getBoundingClientRect();
        const inDarkStudio =
          aboutRect.top <= viewportMid &&
          (!projectsRect || projectsRect.top > viewportMid);
        setIsDarkStudio(inDarkStudio);
      }

      // Active section tracking
      if (contactEl && contactEl.getBoundingClientRect().top <= viewportMid) {
        setActiveSection('contact');
      } else if (projectsEl && projectsEl.getBoundingClientRect().top <= viewportMid) {
        setActiveSection('projects');
      } else if (aboutEl && aboutEl.getBoundingClientRect().top <= viewportMid) {
        setActiveSection('about');
      } else {
        setActiveSection('home');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href, id) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      setIsOpen(false);
      setActiveSection(id);
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none px-4 sm:px-8 pt-4 sm:pt-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left: Minimalist Wordmark */}
        <Link
          href="#home"
          onClick={(e) => handleNavClick(e, '#home', 'home')}
          className={`pointer-events-auto inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full border transition-all duration-500 ${
            isDarkStudio
              ? 'bg-[#141417]/85 border-[#FAF6F0]/15 text-[#FAF6F0] backdrop-blur-md'
              : 'bg-[#FAF6F0]/85 border-[#E2DAD0] text-[#1C1917] backdrop-blur-md'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-[#FF8A00]" />
          <span className="font-display font-bold text-sm sm:text-base tracking-tight">
            Kartik.
          </span>
        </Link>

        {/* Center: Floating Pill Navbar (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className={`pointer-events-auto hidden md:flex items-center gap-1 p-1.5 rounded-full border transition-all duration-500 shadow-sm ${
            isDarkStudio
              ? 'bg-[#141417]/85 border-[#FAF6F0]/15 text-[#FAF6F0] backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.45)]'
              : 'bg-[#F2ECE2]/90 border-[#DFD6C9] text-[#1C1917] backdrop-blur-md shadow-[0_8px_24px_rgba(28,25,23,0.06)]'
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href, item.id)}
                className={`relative px-4 py-1.5 rounded-full font-mono text-xs font-semibold tracking-wider transition-colors duration-300 ${
                  isActive
                    ? isDarkStudio
                      ? 'text-[#111113]'
                      : 'text-[#FAF6F0]'
                    : isDarkStudio
                    ? 'text-[#FAF6F0]/70 hover:text-[#FAF6F0]'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className={`absolute inset-0 rounded-full -z-10 ${
                      isDarkStudio ? 'bg-[#FF8A00]' : 'bg-[#1C1917]'
                    }`}
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Signal Orange CTA + Mobile Menu Toggle */}
        <div className="pointer-events-auto flex items-center gap-2.5">
          <Link
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact', 'contact')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FF8A00] hover:bg-[#E67A00] text-[#1C1917] font-mono text-xs font-bold tracking-wider transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98]"
          >
            <span>GET IN TOUCH</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className={`md:hidden p-2.5 rounded-full border transition-colors duration-300 ${
              isDarkStudio
                ? 'bg-[#141417]/85 border-[#FAF6F0]/15 text-[#FAF6F0]'
                : 'bg-[#F2ECE2]/90 border-[#DFD6C9] text-[#1C1917]'
            }`}
          >
            {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className={`pointer-events-auto md:hidden mt-3 mx-auto max-w-sm rounded-2xl border p-4 shadow-xl backdrop-blur-md ${
              isDarkStudio
                ? 'bg-[#141417]/95 border-[#FAF6F0]/15 text-[#FAF6F0]'
                : 'bg-[#FAF6F0]/95 border-[#DFD6C9] text-[#1C1917]'
            }`}
          >
            <div className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href, item.id)}
                    className={`px-4 py-2.5 rounded-xl font-mono text-xs font-semibold tracking-wider transition-colors ${
                      isActive
                        ? isDarkStudio
                          ? 'bg-[#FF8A00] text-[#111113]'
                          : 'bg-[#1C1917] text-[#FAF6F0]'
                        : isDarkStudio
                        ? 'text-[#FAF6F0]/75 hover:bg-white/10'
                        : 'text-[#57534E] hover:bg-[#EFE9DF]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact', 'contact')}
                className="mt-2 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FF8A00] hover:bg-[#E67A00] text-[#1C1917] font-mono text-xs font-bold tracking-wider"
              >
                <span>GET IN TOUCH</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
