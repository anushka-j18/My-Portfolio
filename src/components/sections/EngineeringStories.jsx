import React, { useState, useCallback, useMemo } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { scrollToSection } from '../../utils/scroll';
import { portfolioProjects, FILTER_CATEGORIES } from '../../data/portfolioProjects';
import FinalReportAction from './FinalReportAction';

const ProjectCard = React.memo(({
  project,
  index,
  isExpanded,
  onToggleDetails,
  shouldReduceMotion,
}) => {
  const Visual = project.VisualComponent;
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const rotateX = useSpring(rotateXRaw, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 220, damping: 24 });

  const handlePointerMove = (e) => {
    if (shouldReduceMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateYRaw.set(px * 4);
    rotateXRaw.set(-py * 4);
  };

  const resetTilt = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };

  return (
    <motion.article
      layout="position"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.06 }}
      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.45,
        delay: shouldReduceMotion ? 0 : Math.min(index * 0.05, 0.2),
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`group/card flex flex-col gap-10 ${
        index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'
      } items-center`}
    >
      {/* Visual / Architecture Diagram with subtle 3D tilt and zoom (non-clickable) */}
      <div className="w-full lg:w-1/2 [perspective:1100px]">
        <motion.div
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
          whileHover={shouldReduceMotion ? undefined : { y: -4 }}
          style={shouldReduceMotion ? undefined : { rotateX, rotateY }}
          className="group/visual w-full aspect-[4/3] bg-soft-gray relative overflow-hidden border border-deep-dark/15 hover:border-accent/45 hover:shadow-[0_24px_48px_-24px_rgba(17,17,17,0.22)] transition-[border-color,box-shadow] duration-300 will-change-transform"
        >
          <Visual />

          <div className="absolute top-4 left-4 text-xs font-semibold tracking-widest uppercase text-white/90 z-20 bg-deep-dark/80 group-hover/card:bg-accent transition-colors duration-300 px-2.5 py-1 rounded backdrop-blur-sm">
            Fig. {project.id}
          </div>
        </motion.div>
      </div>

      {/* Story Content */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center xl:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-accent font-serif text-2xl italic transition-transform duration-300 group-hover/card:translate-x-0.5">
            No. {project.id}
          </span>
          {project.note && (
            <span className="text-[11px] font-mono tracking-wider uppercase text-accent font-semibold px-2.5 py-0.5 bg-accent/10 rounded border border-accent/30">
              {project.note}
            </span>
          )}
        </div>

        <h3 className="text-3xl md:text-4xl font-serif mb-1 leading-tight">
          {project.title}
        </h3>
        <h4 className="text-xs md:text-sm font-medium text-deep-dark/60 mb-3 uppercase tracking-wider">
          {project.subtitle}
        </h4>

        {project.metaTags && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono text-deep-dark/70 mb-4">
            {project.metaTags.map((tag, idx) => (
              <React.Fragment key={tag}>
                {idx > 0 && <span className="text-accent/50">•</span>}
                <span>{tag}</span>
              </React.Fragment>
            ))}
          </div>
        )}

        {/* Crisp description */}
        <p className="text-base text-deep-dark/80 leading-relaxed mb-4 font-serif">
          {project.description}
        </p>

        {/* Contribution Reveal */}
        {project.contribution && (
          <div className="mb-5 pl-3 border-l border-deep-dark/15 group-hover/card:border-accent transition-colors duration-300 text-xs font-serif text-deep-dark/70 leading-relaxed">
            <span className="font-mono text-[10px] uppercase tracking-wider text-accent font-semibold mr-1.5">
              Contribution:
            </span>
            {project.contribution}
          </div>
        )}

        {/* Compact Tech Badges */}
        <div className="mb-5">
          <div className="text-[10px] font-mono uppercase tracking-widest text-deep-dark/60 mb-2 font-semibold">
            Tech Stack
          </div>
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-xs font-mono bg-deep-dark/5 text-deep-dark/80 px-2 py-0.5 rounded border border-deep-dark/10 group-hover/card:border-deep-dark/20 transition-colors"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Top Key Highlights */}
        <div className="mb-6">
          <div className="text-[10px] font-mono uppercase tracking-widest text-deep-dark/60 mb-2 font-semibold">
            Key Technical Highlights
          </div>
          <ul className="space-y-2 text-sm text-deep-dark/85 font-serif">
            {project.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-2 leading-snug">
                <span className="text-accent font-bold text-xs mt-0.5 shrink-0">✦</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Expandable Details Drawer */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
              className="overflow-hidden border-t border-deep-dark/10 pt-4 mb-6 space-y-4"
            >
              {project.extendedFeatures && (
                <div>
                  <h5 className="text-[10px] font-mono uppercase tracking-widest text-deep-dark/60 mb-1.5 font-semibold">
                    Additional Features
                  </h5>
                  <ul className="list-disc list-outside ml-4 text-xs font-serif text-deep-dark/80 space-y-1">
                    {project.extendedFeatures.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.challenges && (
                <div>
                  <h5 className="text-[10px] font-mono uppercase tracking-widest text-deep-dark/60 mb-1.5 font-semibold">
                    Engineering Challenges Tackled
                  </h5>
                  <ul className="list-disc list-outside ml-4 text-xs font-serif text-deep-dark/80 space-y-1">
                    {project.challenges.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.timeline && (
                <div className="text-xs font-mono text-deep-dark/60 pt-2 border-t border-deep-dark/5 flex flex-wrap gap-4">
                  <span>
                    <strong className="text-deep-dark/80">Duration:</strong>{' '}
                    {project.timeline.duration}
                  </span>
                  <span>
                    <strong className="text-deep-dark/80">Timeline:</strong>{' '}
                    {project.timeline.period}
                  </span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-deep-dark/10">
          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-expanded={isExpanded}
              onClick={() => onToggleDetails(project.id)}
              className="text-xs font-semibold tracking-widest uppercase border-b border-deep-dark/40 py-1.5 sm:py-0.5 text-deep-dark/70 hover:text-accent hover:border-accent active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>{isExpanded ? 'Hide Specs' : 'Quick Specs'}</span>
              <span>{isExpanded ? '▴' : '▾'}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {project.finalReportUrl && (
              <FinalReportAction url={project.finalReportUrl} />
            )}
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold tracking-widest uppercase border-b border-deep-dark pb-0.5 hover:text-accent hover:border-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                GitHub ↗
              </a>
            )}
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold tracking-widest uppercase border-b border-accent pb-0.5 text-accent hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Live Demo ↗
              </a>
            )}
            {project.experienceLink && (
              <a
                href={project.experienceLink}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('experience');
                }}
                className="text-xs font-semibold tracking-widest uppercase border-b border-accent pb-0.5 text-accent hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Experience →
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
});

const ENGINEERING_FILTER_STORAGE_KEY = 'portfolio_projects_filter';

const getInitialFilter = () => {
  try {
    const saved = window.sessionStorage?.getItem(ENGINEERING_FILTER_STORAGE_KEY);
    if (saved && FILTER_CATEGORIES.includes(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'All Projects';
};

const EngineeringStories = () => {
  const [selectedFilter, setSelectedFilter] = useState(getInitialFilter);
  const [expandedProjects, setExpandedProjects] = useState({});
  const shouldReduceMotion = useReducedMotion();

  const handleFilterChange = useCallback((category) => {
    setSelectedFilter(category);
    try {
      window.sessionStorage?.setItem(ENGINEERING_FILTER_STORAGE_KEY, category);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const toggleDetails = useCallback((id) => {
    setExpandedProjects((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const categoryCounts = useMemo(
    () =>
      FILTER_CATEGORIES.reduce((acc, cat) => {
        acc[cat] =
          cat === 'All Projects'
            ? portfolioProjects.length
            : portfolioProjects.filter((p) => p.filterCategories.includes(cat)).length;
        return acc;
      }, {}),
    []
  );

  const filteredProjects = useMemo(() => {
    if (selectedFilter === 'All Projects') return portfolioProjects;
    return portfolioProjects.filter((project) => project.filterCategories.includes(selectedFilter));
  }, [selectedFilter]);

  return (
    <section id="projects" className="w-full overflow-x-clip bg-off-white text-deep-dark py-32 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-deep-dark/20 pb-8 gap-6"
        >
          <div>
            <span className="text-accent text-sm font-semibold tracking-widest-lg uppercase mb-4 block">
              Section 03
            </span>
            <h2 className="text-5xl md:text-7xl font-serif">
              ENGINEERING
              <br />
              STORIES
            </h2>
          </div>
          <p className="text-sm uppercase tracking-widest font-semibold text-deep-dark/60 max-w-xs md:text-right hidden md:block">
            Documenting the architecture and execution of complex systems.
          </p>
        </motion.div>

        {/* Editorial Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-20 flex flex-wrap items-center justify-between gap-4 border-b border-deep-dark/10 pb-6 text-xs font-semibold tracking-widest uppercase"
        >
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-5 md:gap-8">
            <span className="text-deep-dark/60">Category /</span>
            {FILTER_CATEGORIES.map((cat) => {
              const isActive = selectedFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(cat)}
                  className={`relative min-h-[36px] sm:min-h-0 py-2 sm:py-1.5 px-3 sm:px-2.5 rounded-sm transition-all duration-200 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isActive
                      ? 'bg-accent text-off-white'
                      : 'text-deep-dark/70 hover:text-accent hover:bg-accent/5'
                  }`}
                >
                  <span>
                    {cat}{' '}
                    <span className={`text-[10px] font-mono ${isActive ? 'text-off-white/85' : 'opacity-70'}`}>
                      ({categoryCounts[cat]})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {selectedFilter !== 'All Projects' && (
            <button
              type="button"
              onClick={() => handleFilterChange('All Projects')}
              className="text-[11px] font-mono text-accent border-b border-accent/40 hover:border-accent py-1 sm:py-0.5 active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Show All Projects ({portfolioProjects.length})
            </button>
          )}
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {filteredProjects.length} projects in {selectedFilter}
        </p>

        {/* Stories List */}
        <motion.div layout className="flex flex-col gap-24">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                isExpanded={!!expandedProjects[project.id]}
                onToggleDetails={toggleDetails}
                shouldReduceMotion={shouldReduceMotion}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Return to Filter Bar Navigation */}
        <div className="mt-16 pt-8 border-t border-deep-dark/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono uppercase tracking-widest text-deep-dark/60">
          <span>
            Showing {filteredProjects.length} of {portfolioProjects.length} projects ({selectedFilter})
          </span>
          <button
            type="button"
            onClick={() => scrollToSection('projects')}
            className="text-deep-dark hover:text-accent border-b border-deep-dark/30 hover:border-accent py-1 active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Back to Category Filters &uarr;
          </button>
        </div>
      </div>
    </section>
  );
};

export default EngineeringStories;
