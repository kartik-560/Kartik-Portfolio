'use client';

import { Github, Linkedin, Mail } from 'lucide-react';

const SOCIAL_LINKS = [
  {
    href: 'https://github.com/kartik-560',
    icon: Github,
    label: 'GitHub',
  },
  {
    href: 'https://www.linkedin.com/in/kartik-kanzode',
    icon: Linkedin,
    label: 'LinkedIn',
  },
  {
    href: 'mailto:kartikkanzode@gmail.com',
    icon: Mail,
    label: 'Email',
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-[#E2DAD0] bg-[#FAF6F0] text-[#1C1917]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#FF8A00]" />
          <span className="font-mono text-xs tracking-wider text-[#57534E]">
            © {new Date().getFullYear()} KARTIK KANZODE. ALL RIGHTS RESERVED.
          </span>
        </div>

        <div className="flex items-center gap-3">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={link.label}
              className="p-2.5 rounded-full bg-white border border-[#E2DAD0] text-[#57534E] hover:text-[#1C1917] hover:border-[#1C1917] transition-colors"
            >
              <link.icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
