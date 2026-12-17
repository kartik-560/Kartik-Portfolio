'use client';

import React from 'react';

const SKILLS = [
  'Next.js & React',
  'Three.js & WebGL',
  'Node.js & Express',
  'Tailwind & Motion',
  'PostgreSQL / Supabase',
];

export default function About({ scanPercent = 0, hudOpacity = 1 }) {
  const showIdentity = scanPercent >= 35;
  const showBio = scanPercent >= 65;
  const showSkills = scanPercent >= 85;

  const formattedCounter = String(Math.min(100, Math.max(0, Math.round(scanPercent)))).padStart(
    3,
    '0'
  );

  return (
    <section
      id="about"
      className="relative z-20 min-h-screen h-auto lg:min-h-screen w-full bg-transparent text-[#FAF6F0] flex flex-col justify-between pt-20 pb-14 lg:pt-24 lg:pb-8 px-4 sm:px-8 pointer-events-none"
    >
      {/* Mobile/Tablet (< 1024px): Dedicated Unobstructed Avatar Showcase Window */}
      <div className="lg:hidden h-[340px] sm:h-[380px] w-full pointer-events-none" />

      {/* Spatial HUD Grid (Mobile: stacked below avatar | Desktop: Left / Center 3D Stage / Right) */}
      <div
        className="relative z-20 max-w-7xl w-full mx-auto lg:my-auto py-2 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center transition-opacity duration-200"
        style={{ opacity: hudOpacity }}
      >
        {/* Left Column: Identity (35%) + Bio (65%) */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          {/* Left-Top HUD Card (35% scan on desktop, always visible on mobile) */}
          <div
            className={`relative pointer-events-auto transition-all duration-500 ease-out opacity-100 translate-y-0 ${
              showIdentity
                ? 'lg:opacity-100 lg:translate-y-0'
                : 'lg:opacity-0 lg:translate-y-4 lg:pointer-events-none'
            }`}
          >
            <div className="p-4 sm:p-5 rounded-xl bg-[#141210]/90 lg:bg-[#141210]/80 backdrop-blur-md border border-[#FAF6F0]/12">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FAF6F0] tracking-tight">
                Kartik Kanzode
              </h2>
              <p className="font-mono text-xs sm:text-sm text-[#FF8A00] mt-1">
                Full-Stack Developer
              </p>
            </div>

            {/* SVG Leader Line pointing to Center Avatar (Desktop only) */}
            <svg
              className="hidden lg:block absolute top-1/2 -right-20 w-20 h-10 -translate-y-1/2 pointer-events-none overflow-visible"
              viewBox="0 0 80 40"
              fill="none"
            >
              <path
                d="M 0 20 L 42 20 L 74 34"
                stroke="#FAF6F0"
                strokeOpacity="0.28"
                strokeWidth="1.25"
              />
              <circle cx="74" cy="34" r="3.5" fill="#FF8A00" />
              <circle cx="74" cy="34" r="7" fill="#FF8A00" fillOpacity="0.24" />
            </svg>
          </div>

          {/* Left-Bottom HUD Card (65% scan on desktop, always visible on mobile) */}
          <div
            className={`relative pointer-events-auto transition-all duration-500 ease-out opacity-100 translate-y-0 ${
              showBio
                ? 'lg:opacity-100 lg:translate-y-0'
                : 'lg:opacity-0 lg:translate-y-4 lg:pointer-events-none'
            }`}
          >
            <div className="p-4 sm:p-5 rounded-xl bg-[#141210]/90 lg:bg-[#141210]/80 backdrop-blur-md border border-[#FAF6F0]/12">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF8A00] mb-1.5">
                About
              </p>
              <p className="text-sm sm:text-base text-[#FAF6F0]/85 leading-relaxed">
                Engineering student &amp; freelance web developer crafting fast, tactile interfaces
                with Next.js, React, and real-time 3D web graphics.
              </p>
            </div>

            {/* SVG Leader Line pointing to Center Avatar (Desktop only) */}
            <svg
              className="hidden lg:block absolute top-1/2 -right-20 w-20 h-10 -translate-y-1/2 pointer-events-none overflow-visible"
              viewBox="0 0 80 40"
              fill="none"
            >
              <path
                d="M 0 20 L 42 20 L 74 6"
                stroke="#FAF6F0"
                strokeOpacity="0.28"
                strokeWidth="1.25"
              />
              <circle cx="74" cy="6" r="3.5" fill="#FF8A00" />
              <circle cx="74" cy="6" r="7" fill="#FF8A00" fillOpacity="0.24" />
            </svg>
          </div>
        </div>

        {/* Center Spacer for Fixed 3D Avatar + Floor Riser (Desktop only) */}
        <div className="hidden lg:flex lg:col-span-4 min-h-[300px] items-end justify-center pointer-events-none" />

        {/* Right Column: Skills HUD Card (85% scan on desktop, always visible on mobile) */}
        <div className="lg:col-span-4">
          <div
            className={`relative pointer-events-auto transition-all duration-500 ease-out opacity-100 translate-y-0 ${
              showSkills
                ? 'lg:opacity-100 lg:translate-y-0'
                : 'lg:opacity-0 lg:translate-y-4 lg:pointer-events-none'
            }`}
          >
            {/* SVG Leader Line pointing from Center Avatar to Right Card (Desktop only) */}
            <svg
              className="hidden lg:block absolute top-1/2 -left-20 w-20 h-10 -translate-y-1/2 pointer-events-none overflow-visible"
              viewBox="0 0 80 40"
              fill="none"
            >
              <path
                d="M 80 20 L 38 20 L 6 12"
                stroke="#FAF6F0"
                strokeOpacity="0.28"
                strokeWidth="1.25"
              />
              <circle cx="6" cy="12" r="3.5" fill="#FF8A00" />
              <circle cx="6" cy="12" r="7" fill="#FF8A00" fillOpacity="0.24" />
            </svg>

            <div className="p-4 sm:p-5 rounded-xl bg-[#141210]/90 lg:bg-[#141210]/80 backdrop-blur-md border border-[#FAF6F0]/12">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF8A00] mb-0.5">
                Capabilities
              </p>
              <h3 className="font-display text-lg font-bold text-[#FAF6F0] mb-3">
                Core Stack
              </h3>

              <ul className="flex flex-col gap-2">
                {SKILLS.map((skill, idx) => (
                  <li
                    key={skill}
                    className="flex items-center justify-between px-3 py-2 rounded-lg border border-[#FAF6F0]/10 bg-[#0D0D0F]/65 font-mono text-xs sm:text-sm text-[#FAF6F0]/90"
                  >
                    <span>{skill}</span>
                    <span className="text-[10px] text-[#FF8A00]">0{idx + 1}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Floor Riser Live Counter (000 - 100, Desktop pinned indicator) */}
      <div
        className="relative z-20 max-w-7xl w-full mx-auto hidden lg:flex flex-col items-center justify-center gap-1.5 pointer-events-none transition-opacity duration-200"
        style={{ opacity: hudOpacity }}
      >
        <div className="px-4 py-1 rounded-full backdrop-blur-md flex items-center gap-3 bg-[#141210]/80 border border-[#FAF6F0]/12">
          <span className="font-mono text-sm font-semibold text-[#FAF6F0]/60 tabular-nums tracking-widest">
            {formattedCounter}
          </span>
        </div>
        <div className="w-40 h-0.5 rounded-full bg-[#FAF6F0]/10 overflow-hidden">
          <div
            className="h-full bg-[#FF8A00] transition-all duration-100"
            style={{ width: `${Math.min(100, Math.max(0, scanPercent))}%` }}
          />
        </div>
      </div>
    </section>
  );
}
