'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS_DATA } from '@/lib/portfolioData';

const CATEGORIES = ['All', 'Website', 'Dashboards', 'Frontend'];

function ProjectCard({ project, index }) {
  const isExternal = project.demoUrl && project.demoUrl !== '#';

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      className="group bg-white border border-[#E2DAD0] rounded-2xl overflow-hidden flex flex-col h-full transition-colors duration-300 hover:border-[#1C1917]"
    >
      {/* Editorial Frame Image (next/image with aspect-video for CLS = 0) */}
      <div className="relative aspect-video w-full overflow-hidden border-b border-[#E2DAD0] bg-[#EFE9DF]">
        <Image
          src={project.image}
          alt={project.alt || project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          loading="lazy"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <span className="absolute top-3.5 left-3.5 z-10 px-2.5 py-1 rounded bg-[#FAF6F0]/95 border border-[#DFD6C9] font-mono text-[10px] font-semibold tracking-wider uppercase text-[#1C1917]">
          {project.category}
        </span>
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <h3 className="font-display text-xl font-bold text-[#1C1917] tracking-tight">
            {project.title}
          </h3>
          <span className="font-mono text-xs text-[#78716C] shrink-0">
            0{project.id}
          </span>
        </div>

        <p className="text-sm text-[#57534E] leading-relaxed mb-6 flex-grow">
          {project.description}
        </p>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-[11px] font-mono bg-[#FAF6F0] text-[#44403C] rounded border border-[#E2DAD0]"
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
          className="inline-flex items-center justify-between pt-4 border-t border-[#EFE9DF] font-mono text-xs font-bold tracking-wider uppercase text-[#1C1917] group-hover:text-[#FF8A00] transition-colors mt-auto"
        >
          <span>View Project</span>
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative py-24 md:py-32 bg-[#FAF6F0] text-[#1C1917] border-t border-[#E2DAD0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div>
            <div className="inline-block -rotate-1 bg-[#22408C] text-white font-mono text-[11px] font-semibold tracking-[0.18em] px-3 py-1 mb-4 uppercase">
              SELECTED_WORK // 03
            </div>
            <h2
              id="projects-heading"
              className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#1C1917]"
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
                  onClick={() => setActiveFilter(category)}
                  className={`px-4 py-2 rounded-full font-mono text-xs font-semibold tracking-wider transition-all duration-200 border ${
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

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
