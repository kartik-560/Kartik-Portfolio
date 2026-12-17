'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import About from '@/components/About';

const Scene = dynamic(() => import('@/components/canvas/Scene'), {
  ssr: false,
  loading: () => null,
});

gsap.registerPlugin(ScrollTrigger);

export default function ScrollOrchestrator({ heroContent, children }) {
  const heroCardRef = useRef(null);
  const transitionTriggerRef = useRef(null);
  const aboutPinRef = useRef(null);
  const projectsTriggerRef = useRef(null);

  const [scanPercent, setScanPercent] = useState(0);
  const [canvasOpacity, setCanvasOpacity] = useState(1);
  const [hudOpacity, setHudOpacity] = useState(1);
  const [isOffscreen, setIsOffscreen] = useState(false);

  const scrollStateRef = useRef({
    heroProgress: 0,
    detachProgress: 0,
    scanProgress: 0,
    exitProgress: 0,
  });

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const mm = gsap.matchMedia();

    // Shared Act 2 Hero Card Tilt (Desktop & Mobile)
    const setupCommon = () => {
      if (heroCardRef.current && transitionTriggerRef.current) {
        gsap.to(heroCardRef.current, {
          borderBottomLeftRadius: '44px',
          borderBottomRightRadius: '44px',
          scale: 0.96,
          y: -28,
          ease: 'none',
          scrollTrigger: {
            trigger: transitionTriggerRef.current,
            start: 'top bottom',
            end: 'top top',
            scrub: true,
            onUpdate: (self) => {
              scrollStateRef.current.detachProgress = self.progress;
            },
          },
        });
      }

      if (projectsTriggerRef.current) {
        // Keep 3D studio visible in upper viewport until #projects covers the top
        ScrollTrigger.create({
          trigger: projectsTriggerRef.current,
          start: 'top 20%',
          end: 'top top',
          scrub: true,
          onUpdate: (self) => {
            scrollStateRef.current.exitProgress = self.progress;
            setCanvasOpacity(1 - self.progress);
            setIsOffscreen(self.progress >= 0.95);
          },
        });

        // Fade HUD cards gently just before #projects overlaps them
        ScrollTrigger.create({
          trigger: projectsTriggerRef.current,
          start: 'top 65%',
          end: 'top 20%',
          scrub: true,
          onUpdate: (self) => {
            setHudOpacity(1 - self.progress);
          },
        });
      }
    };

    // Desktop (>= 1024px): Pinned Act 2 choreography
    mm.add('(min-width: 1024px)', () => {
      setupCommon();
      if (aboutPinRef.current) {
        ScrollTrigger.create({
          trigger: aboutPinRef.current,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: true,
          onUpdate: (self) => {
            scrollStateRef.current.scanProgress = self.progress;
            setScanPercent(Math.round(self.progress * 100));
          },
        });
      }
    });

    // Mobile & Tablet (< 1024px): Unpinned natural vertical flow (no 100vh trap)
    mm.add('(max-width: 1023px)', () => {
      setupCommon();
      if (aboutPinRef.current) {
        ScrollTrigger.create({
          trigger: aboutPinRef.current,
          start: 'top 80%',
          end: 'bottom 55%',
          scrub: true,
          onUpdate: (self) => {
            scrollStateRef.current.scanProgress = self.progress;
            setScanPercent(Math.round(self.progress * 100));
          },
        });
      }
    });

    return () => {
      mm.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative bg-[#0D0D0F]">
      {/* Persistent Fixed WebGL Stage (Layer 2: z-10) */}
      <Scene
        scrollStateRef={scrollStateRef}
        canvasOpacity={canvasOpacity}
        isOffscreen={isOffscreen}
      />

      {/* ACT 1: WARM TACTILE STUDIO (HERO) */}
      <section
        id="home"
        aria-labelledby="hero-heading"
        className="relative min-h-screen text-[#1C1917] flex items-start lg:items-center pt-24 sm:pt-28 lg:pt-32 pb-8 lg:pb-16 px-4 sm:px-8"
      >
        {/* Background Card Layer (z-0: sits BEHIND the z-10 3D Canvas) */}
        <div
          ref={heroCardRef}
          className="absolute inset-0 z-0 bg-[#FAF6F0] shadow-[0_24px_60px_rgba(0,0,0,0.45)] origin-bottom will-change-transform pointer-events-none"
        />

        {/* Server-rendered Hero Content (z-20: sits ABOVE the z-10 3D Canvas) */}
        {heroContent}
      </section>

      {/* ACT 2 & 3: WORLD TRANSITION + PINNED 3-WALL STUDIO */}
      <div ref={transitionTriggerRef} className="relative z-20 bg-transparent">
        <div ref={aboutPinRef} className="relative z-20 bg-transparent">
          <About scanPercent={scanPercent} hudOpacity={hudOpacity} />
        </div>
      </div>

      {/* ACT 4: EDITORIAL PROJECTS, FAQ & CONTACT (Layer 4: z-30) */}
      <div ref={projectsTriggerRef} className="relative z-30 bg-[#FAF6F0]">
        {children}
      </div>
    </div>
  );
}
