'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS_DATA } from '@/lib/portfolioData';

const CATEGORIES = ['All', 'Website', 'Dashboards', 'Frontend'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [layout, setLayout] = useState({ cardWidth: 320, radius: 450 });

  const ringRef = useRef(null);
  const rotationRef = useRef(0);
  const isPausedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartRotRef = useRef(0);
  const dragMovedRef = useRef(false);
  const activeIndexRef = useRef(0);

  const filteredProjects = useMemo(
    () =>
      activeFilter === 'All'
        ? PROJECTS_DATA
        : PROJECTS_DATA.filter((p) => p.category === activeFilter),
    [activeFilter]
  );

  const count = filteredProjects.length;
  const stepAngle = count > 0 ? 360 / count : 360;
  const { cardWidth, radius } = layout;

  // Compute exact polygon-chord radius so adjacent cards never intersect on any screen size
  useEffect(() => {
    const updateLayout = () => {
      const w = window.innerWidth;
      let cw = 320;
      let gap = 44;
      let minR = 440;

      if (w < 480) {
        cw = 205;
        gap = 18;
        minR = 230;
      } else if (w < 640) {
        cw = 235;
        gap = 22;
        minR = 265;
      } else if (w < 1024) {
        cw = 280;
        gap = 28;
        minR = 330;
      }

      const chordRadius =
        count > 2 ? (cw + gap) / (2 * Math.tan(Math.PI / count)) : minR * 0.65;

      setLayout({
        cardWidth: cw,
        radius: Math.max(minR, Math.ceil(chordRadius)),
      });
    };

    updateLayout();
    window.addEventListener('resize', updateLayout);
    return () => window.removeEventListener('resize', updateLayout);
  }, [count]);

  const applyTransform = useCallback(
    (deg) => {
      if (ringRef.current) {
        ringRef.current.style.transform = `translateZ(-${radius}px) rotateY(${deg}deg)`;
      }
      if (count > 0) {
        const rawIdx = Math.round(-deg / stepAngle);
        const normalized = ((rawIdx % count) + count) % count;
        if (normalized !== activeIndexRef.current) {
          activeIndexRef.current = normalized;
          setActiveIndex(normalized);
        }
      }
    },
    [radius, count, stepAngle]
  );

  // Continuous 60fps 360-degree auto-rotation
  useEffect(() => {
    if (count <= 1) return undefined;

    let rafId;
    let lastTime = performance.now();
    const degPerSec = 10; // Smooth continuous 360-degree glide

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isPausedRef.current && !isDraggingRef.current) {
        rotationRef.current -= degPerSec * dt;
        applyTransform(rotationRef.current);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [count, applyTransform]);

  const handleFilterChange = (category) => {
    setActiveFilter(category);
    rotationRef.current = 0;
    activeIndexRef.current = 0;
    setActiveIndex(0);
    applyTransform(0);
  };

  const snapToStep = (delta) => {
    if (count <= 1) return;
    const targetIdx = (activeIndexRef.current + delta + count) % count;
    rotationRef.current -= delta * stepAngle;
    activeIndexRef.current = targetIdx;
    setActiveIndex(targetIdx);
    applyTransform(rotationRef.current);
  };

  const goToIndex = (targetIdx) => {
    if (count <= 1 || targetIdx === activeIndexRef.current) return;
    let diff = targetIdx - activeIndexRef.current;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    rotationRef.current -= diff * stepAngle;
    activeIndexRef.current = targetIdx;
    setActiveIndex(targetIdx);
    applyTransform(rotationRef.current);
  };

  const handlePointerDown = (e) => {
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartRotRef.current = rotationRef.current;
    dragMovedRef.current = false;
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 5) {
      dragMovedRef.current = true;
    }
    rotationRef.current = dragStartRotRef.current + dx * 0.28;
    applyTransform(rotationRef.current);
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      snapToStep(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      snapToStep(-1);
    }
  };

  const activeProject = filteredProjects[activeIndex] || filteredProjects[0];

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative py-16 sm:py-24 md:py-32 bg-[#FAF6F0] text-[#1C1917] border-t border-[#E2DAD0] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8 mb-8 sm:mb-12">
          <div>
            <div className="inline-block -rotate-1 bg-[#22408C] text-white font-mono text-[11px] font-semibold tracking-[0.18em] px-3 py-1 mb-3 sm:mb-4 uppercase">
              SELECTED_WORK // 03
            </div>
            <h2
              id="projects-heading"
              className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#1C1917]"
            >
              Featured Projects
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleFilterChange(category)}
                  className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full font-mono text-[11px] sm:text-xs font-semibold tracking-wider transition-all duration-200 border ${
                    isActive
                      ? 'bg-[#1C1917] text-[#FAF6F0] border-[#1C1917]'
                      : 'bg-white text-[#57534E] border-[#DFD6C9] hover:border-[#1C1917] hover:text-[#1C1917]'
                  }`}
                >
                  {category.toUpperCase()}
                </button>
              );
            })}
          </div>
        </div>

        {/* 360-Degree Continuous 3D Carousel Stage */}
        <div
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="360-degree 3D Projects Carousel"
          onKeyDown={handleKeyDown}
          onMouseEnter={() => {
            isPausedRef.current = true;
          }}
          onMouseLeave={() => {
            isPausedRef.current = false;
            isDraggingRef.current = false;
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative w-full h-[410px] sm:h-[460px] md:h-[490px] flex items-center justify-center select-none cursor-grab active:cursor-grabbing focus:outline-none"
          style={{
            perspective: radius < 260 ? '1100px' : '1600px',
            touchAction: 'pan-y',
          }}
        >
          {/* 3D Rotating Cylinder Ring */}
          <div
            ref={ringRef}
            className="relative h-[375px] sm:h-[415px] lg:h-[430px] will-change-transform"
            style={{
              width: `${cardWidth}px`,
              transformStyle: 'preserve-3d',
              transform: `translateZ(-${radius}px) rotateY(0deg)`,
            }}
          >
            {filteredProjects.map((project, index) => {
              const cardAngle = index * stepAngle;
              const isFront = index === activeIndex;
              const isExternal = project.demoUrl && project.demoUrl !== '#';

              let dist = Math.abs(index - activeIndex);
              if (dist > count / 2) dist = count - dist;
              const cardOpacity = dist === 0 ? 1 : dist === 1 ? 0.88 : 0.35;

              return (
                <article
                  key={project.id}
                  onClick={() => {
                    if (!dragMovedRef.current && !isFront) {
                      goToIndex(index);
                    }
                  }}
                  className={`absolute inset-0 bg-white rounded-2xl overflow-hidden flex flex-col border transition-opacity duration-300 ${
                    isFront
                      ? 'border-[#1C1917] shadow-[0_24px_60px_rgba(28,25,23,0.16)]'
                      : 'border-[#E2DAD0] shadow-md cursor-pointer hover:border-[#78716C]'
                  }`}
                  style={{
                    transform: `rotateY(${cardAngle}deg) translateZ(${radius}px)`,
                    backfaceVisibility: 'visible',
                    opacity: cardOpacity,
                  }}
                >
                  {/* Editorial Frame Image */}
                  <div className="relative aspect-video w-full overflow-hidden border-b border-[#E2DAD0] bg-[#EFE9DF] shrink-0">
                    <Image
                      src={project.image}
                      alt={project.alt || project.title}
                      fill
                      sizes="(max-width: 640px) 265px, 320px"
                      loading="lazy"
                      draggable={false}
                      className="object-cover pointer-events-none"
                    />
                    <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded bg-[#FAF6F0]/95 border border-[#DFD6C9] font-mono text-[10px] font-semibold tracking-wider uppercase text-[#1C1917]">
                      {project.category}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 sm:p-5 flex flex-col flex-grow">
                    <div className="flex items-start justify-between gap-2 mb-1.5 sm:mb-2">
                      <h3 className="font-display text-base sm:text-xl font-bold text-[#1C1917] tracking-tight">
                        {project.title}
                      </h3>
                      <span className="font-mono text-[11px] sm:text-xs text-[#78716C] shrink-0">
                        0{project.id}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed mb-3 sm:mb-4 flex-grow line-clamp-3">
                      {project.description}
                    </p>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1 sm:gap-1.5 mb-3 sm:mb-4">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-[10px] font-mono bg-[#FAF6F0] text-[#44403C] rounded border border-[#E2DAD0]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Link */}
                    <a
                      href={project.demoUrl}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      onClick={(e) => {
                        if (!isFront) {
                          e.preventDefault();
                          goToIndex(index);
                        }
                      }}
                      className="inline-flex items-center justify-between pt-3 border-t border-[#EFE9DF] font-mono text-xs font-bold tracking-wider uppercase text-[#1C1917] hover:text-[#FF8A00] transition-colors mt-auto"
                    >
                      <span>{isFront ? 'View Project' : 'Bring to Front'}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Carousel Controls & Active Indicator */}
        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#E2DAD0] pt-5 sm:pt-6">
          <div className="flex items-center gap-2 sm:gap-3 font-mono text-xs text-[#57534E]">
            <span className="text-[#1C1917] font-bold">
              {String(activeIndex + 1).padStart(2, '0')}
            </span>
            <span>/</span>
            <span>{String(count).padStart(2, '0')}</span>
            <span className="text-[#A89F91]">•</span>
            <span className="truncate max-w-[190px] sm:max-w-[240px]">
              {activeProject?.title}
            </span>
          </div>

          {/* Dot Indicators */}
          <div className="flex items-center gap-2">
            {filteredProjects.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                aria-label={`Show ${project.title}`}
                onClick={() => goToIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? 'w-7 bg-[#FF8A00]'
                    : 'w-2 bg-[#D6CEC2] hover:bg-[#78716C]'
                }`}
              />
            ))}
          </div>

          {/* Prev / Next Buttons */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => snapToStep(-1)}
              aria-label="Previous project"
              className="p-2.5 rounded-full bg-white border border-[#DFD6C9] hover:border-[#1C1917] text-[#1C1917] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => snapToStep(1)}
              aria-label="Next project"
              className="p-2.5 rounded-full bg-[#1C1917] hover:bg-[#FF8A00] text-[#FAF6F0] hover:text-[#1C1917] transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
