import React, { useState, useMemo } from 'react';
import { portfolioData } from '../data/portfolioData';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './Icons';

const FILTER_OPTIONS = ['All', 'Cloud & IoT', 'Courses', 'Apps'];

export default function TomCurvedShowcase() {
  const { projects } = portfolioData;
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeIdx, setActiveIdx] = useState(0);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((p) => p.filterGroup === activeFilter);
  }, [projects, activeFilter]);

  const safeIdx = activeIdx >= filteredProjects.length ? 0 : activeIdx;
  const curProject = filteredProjects[safeIdx];

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    setActiveIdx(0);
  };

  const nextProject = () => {
    setActiveIdx((prev) => (prev + 1) % filteredProjects.length);
  };

  const prevProject = () => {
    setActiveIdx((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  const formatNum = (n) => String(n).padStart(2, '0');

  return (
    <section id="work" className="py-24 sm:py-36 px-5 sm:px-12 max-w-7xl mx-auto border-t border-[#E7E1D7]/[0.1] relative z-10">
      {/* Eyebrow & Project Counter */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-8 border-b border-[#E7E1D7]/[0.1] mb-8 gap-4">
        <div>
          <div className="text-xs font-mono tracking-widest text-[#F34213] uppercase mb-2">
            WHAT Y<span className="playfair-o">O</span>U’RE HERE F<span className="playfair-o">O</span>R (I GUESS)
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl uppercase tracking-tight text-[#E7E1D7]">
            SELECTED W<span className="playfair-o">O</span>RK.
          </h2>
        </div>

        {/* Counter & Controls */}
        <div className="flex items-center space-x-6">
          <div className="font-mono text-lg font-bold tracking-widest text-[#E7E1D7]">
            {formatNum(safeIdx + 1)}/{formatNum(filteredProjects.length)}
          </div>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={prevProject}
              disabled={filteredProjects.length <= 1}
              className="w-12 h-12 rounded-full tom-glass hover:bg-white/[0.15] text-[#E7E1D7] hover:text-[#F34213] disabled:opacity-40 flex items-center justify-center transition-all duration-150 active:scale-95"
              aria-label="Previous Project"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextProject}
              disabled={filteredProjects.length <= 1}
              className="w-12 h-12 rounded-full tom-glass hover:bg-white/[0.15] text-[#E7E1D7] hover:text-[#F34213] disabled:opacity-40 flex items-center justify-center transition-all duration-150 active:scale-95"
              aria-label="Next Project"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 mb-8" role="tablist" aria-label="Filter projects by category">
        {FILTER_OPTIONS.map((filter) => {
          const count = filter === 'All' ? projects.length : projects.filter((p) => p.filterGroup === filter).length;
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleFilterChange(filter)}
              className={`px-4 py-2.5 min-h-[44px] rounded-full font-mono text-xs uppercase tracking-widest border transition-all duration-150 flex items-center gap-2 ${
                isActive
                  ? 'bg-[#F34213] text-[#0B0B0B] border-[#F34213] font-bold shadow-[0_0_20px_rgba(243,66,19,0.28)]'
                  : 'tom-glass text-[#8E8B83] hover:text-[#E7E1D7] border-[#E7E1D7]/[0.12]'
              }`}
            >
              <span>{filter}</span>
              <span className={`text-[10px] ${isActive ? 'text-[#0B0B0B]/80' : 'text-[#F34213]'}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main 3D Curved Glass Container Showcase */}
      <div
        className="relative rounded-3xl tom-glass-elevated border border-[#E7E1D7]/[0.15] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.8)] project-card"
        data-cursor="view"
        data-cursor-text="Explore"
      >
        {/* Curved Glass Top Status Line */}
        <div className="px-6 py-4 bg-white/[0.03] border-b border-[#E7E1D7]/[0.1] flex items-center justify-between text-xs font-mono tracking-widest uppercase text-[#8E8B83]">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F34213]" />
            <span className="text-[#E7E1D7] font-semibold">{curProject.category}</span>
          </div>

          <div className="hidden sm:flex items-center space-x-3">
            <span>{curProject.type || 'PROJECT'}</span>
            <span>•</span>
            <span className="text-[#F34213]">{curProject.filterGroup}</span>
          </div>
        </div>

        {/* Curved Glass Display Body */}
        <div className="p-6 sm:p-12 crt-overlay">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#F34213] uppercase tracking-widest font-bold">
                  SYSTEM {formatNum(safeIdx + 1)}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-widest border border-[#E7E1D7]/[0.15] text-[#8E8B83]">
                  {curProject.type || 'Case Study'}
                </span>
              </div>

              <h3 className="font-display font-extrabold text-3xl sm:text-5xl uppercase tracking-tight text-[#E7E1D7] leading-[1.05]">
                {curProject.title}
              </h3>

              <p className="font-sans text-base sm:text-lg text-[#8E8B83] leading-relaxed">
                {curProject.description}
              </p>

              <div className="space-y-2 pt-2">
                {curProject.highlights.map((h, i) => (
                  <div key={i} className="flex items-start space-x-2 text-xs sm:text-sm text-[#E7E1D7]/90 font-mono">
                    <span className="text-[#F34213]">▸</span>
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 pt-2">
                {curProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-mono bg-white/[0.05] text-[#E7E1D7] rounded-md border border-[#E7E1D7]/[0.1]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Repo Link CTA (for public GitHub projects) */}
              {curProject.repoUrl && (
                <div className="pt-2">
                  <a
                    href={curProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-full bg-[#F34213] hover:bg-white text-[#0B0B0B] font-mono font-bold text-xs uppercase tracking-widest transition-all duration-150 hover:scale-[1.02] active:scale-95"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>View on GitHub</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>

            {/* Right: Retro-Futuristic Terminal Display (5 cols) */}
            {curProject.terminal && (
              <div className="lg:col-span-5 rounded-2xl dark-terminal-card border border-white/[0.12] p-5 font-mono text-xs shadow-inner space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-white/[0.08] text-[10px] text-[#8E8B83]">
                  <span>{curProject.terminal.title}</span>
                  <span className="text-emerald-400">{curProject.terminal.status}</span>
                </div>

                <div className="space-y-1.5 text-xs text-[#8E8B83] overflow-x-auto">
                  <div className="text-[#F34213] whitespace-nowrap">{curProject.terminal.cmd}</div>
                  {curProject.terminal.lines.map((line, idx) => (
                    <div key={idx} className="text-white whitespace-pre-wrap">{line}</div>
                  ))}
                  <div className="text-emerald-400 pt-2">{curProject.terminal.ok}</div>
                </div>

                <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-[11px] text-[#8E8B83]">
                  <span>{curProject.terminal.footerLabel}</span>
                  <span className="text-[#F34213] font-bold">{curProject.terminal.footerValue}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Project Selector Scrub Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-[#E7E1D7]/[0.1] bg-[#121212] showcase-scrub-bar">
          {filteredProjects.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`p-4 min-h-[56px] text-left font-mono text-xs transition-colors border-b sm:border-r border-[#E7E1D7]/[0.1] ${
                safeIdx === idx
                  ? 'bg-[#F34213] text-[#0B0B0B] font-bold'
                  : 'text-[#8E8B83] hover:text-[#E7E1D7] hover:bg-white/[0.03]'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] opacity-75">
                <span>{formatNum(idx + 1)}</span>
                <span>{p.type}</span>
              </div>
              <div className="truncate mt-0.5">{p.title}</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
