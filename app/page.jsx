import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import ScrollOrchestrator from '@/components/ScrollOrchestrator';
import Projects from '@/components/Project';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';

export default function Home() {
  const heroContent = (
    <div className="relative z-20 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-center">
      {/* Left / Top Column: Server-Rendered LCP Hero Typography */}
      <div className="lg:col-span-6 space-y-5 lg:space-y-7 bg-[#FAF6F0]/95 lg:bg-transparent pb-3 lg:pb-0">
        <div className="inline-block -rotate-2 bg-[#22408C] text-white font-mono text-xs sm:text-sm font-semibold tracking-[0.16em] px-4 py-1.5 shadow-sm">
          WEB DEVELOPER
        </div>

        <h1
          id="hero-heading"
          className="font-display text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.04] text-[#1C1917]"
        >
          Kartik
          <br />
          Kanzode
        </h1>

        <p className="text-sm sm:text-base lg:text-lg text-[#57534E] max-w-md leading-relaxed">
          Engineering student &amp; freelance developer building fast, tactile web applications with
          Next.js, React, and interactive 3D graphics.
        </p>

        <div className="flex flex-row flex-wrap items-center gap-3 pt-1">
          <Link
            href="#projects"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 lg:px-6 lg:py-3.5 rounded-full bg-[#FF8A00] hover:bg-[#E67A00] text-[#1C1917] font-mono text-xs lg:text-sm font-bold tracking-wider transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98]"
          >
            <span>EXPLORE WORK</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>

          <Link
            href="#about"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 lg:py-3.5 rounded-full border border-[#D6CEC2] hover:border-[#1C1917] text-[#1C1917] font-mono text-xs lg:text-sm font-semibold tracking-wider transition-colors duration-200"
          >
            <span>INITIATE SCAN</span>
            <ArrowDownRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="pt-4 lg:pt-6 border-t border-[#E6DFD3] flex flex-wrap items-center gap-2 font-mono text-[11px] sm:text-xs text-[#57534E]">
          <span className="px-2.5 py-1 rounded-full bg-[#EFE9DF] text-[#44403C]">
            BASED IN INDIA
          </span>
          <span className="px-2.5 py-1 rounded-full bg-[#EFE9DF] text-[#44403C]">
            NEXT.JS / THREE.JS
          </span>
          <span className="px-2.5 py-1 rounded-full bg-[#EFE9DF] text-[#44403C]">
            AVAILABLE FOR FREELANCE
          </span>
        </div>
      </div>

      {/* Right / Bottom Column: Dedicated Open Stage for 3D Studio Desk + Seated Avatar */}
      <div className="lg:col-span-6 h-[340px] sm:h-[380px] lg:h-auto lg:min-h-[520px] flex items-end justify-end pointer-events-none">
        <div className="hidden lg:flex items-center gap-2 font-mono text-[11px] text-[#78716C] tracking-widest uppercase">
          <span className="w-2 h-2 rounded-full bg-[#FF8A00]" />
          <span>SCROLL TO ENTER STUDIO</span>
        </div>
      </div>
    </div>
  );

  return (
    <ScrollOrchestrator heroContent={heroContent}>
      <Projects />
      <FAQ />
      <Contact />
    </ScrollOrchestrator>
  );
}
