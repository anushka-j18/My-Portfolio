import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { scrollToSection } from '../../utils/scroll';

const toolkitData = [
  {
    category: 'Languages',
    skills: ['Java', 'Python', 'C++', 'JavaScript', 'TypeScript'],
  },
  {
    category: 'Frontend',
    skills: ['React.js', 'Next.js', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    category: 'Backend & APIs',
    skills: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs'],
  },
  {
    category: 'Databases',
    skills: ['MongoDB', 'PostgreSQL'],
  },
  {
    category: 'AI / ML & Vision',
    skills: ['TensorFlow', 'YOLO (v7/v8)', 'ONNX', 'OCR', 'LLM APIs'],
  },
  {
    category: 'Cloud & Platforms',
    skills: ['Supabase', 'Vercel', 'Render'],
  },
  {
    category: 'Developer Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman'],
  },
  {
    category: 'Leadership & Strengths',
    skills: ['Event Planning', 'Public Speaking & Anchoring', 'Team Leadership', 'Problem Solving'],
  },
];

const skillDetails = {
  Java: {
    context: 'Object-oriented programming and core computer science coursework.',
    section: { id: 'education', label: 'View Education' },
  },
  Python: {
    context: 'Backend services and AI/CV pipelines in AI Evaluation System, Nucleus, FactForge, Histori.Ai, and OrthoScan.',
    section: { id: 'projects', label: 'Explore Python Projects' },
  },
  'C++': {
    context: 'Data structures, algorithms, and foundational problem solving.',
    section: { id: 'education', label: 'View Education' },
  },
  JavaScript: {
    context: 'Interactive UI engineering and full-stack application development across portfolio projects.',
    section: { id: 'projects', label: 'Explore Web Projects' },
  },
  TypeScript: {
    context: 'Type-safe frontend and API workflows across MYRAA, FactForge, XURVA, and Study Planner.',
    section: { id: 'projects', label: 'Explore TypeScript Projects' },
  },
  'React.js': {
    context: 'Frontend interfaces across AI Evaluation System, MYRAA, FactForge, XURVA, Study Planner, Histori.Ai, and Badminton Score Counter.',
    section: { id: 'projects', label: 'Explore React Projects' },
  },
  'Next.js': {
    context: 'Full-stack React architecture powering AI Evaluation System, FactForge, and Study Planner.',
    section: { id: 'projects', label: 'Explore Next.js Projects' },
  },
  'Tailwind CSS': {
    context: 'Responsive styling and layout systems in Study Planner, Badminton Score Counter, and this portfolio.',
    section: { id: 'projects', label: 'Explore Frontend Projects' },
  },
  HTML5: {
    context: 'Semantic structure and accessible markup across web applications.',
    section: { id: 'projects', label: 'Explore Web Projects' },
  },
  CSS3: {
    context: 'Responsive styling, grid layouts, and subtle editorial transitions.',
    section: { id: 'projects', label: 'Explore Web Projects' },
  },
  'Node.js': {
    context: 'Backend services supporting MYRAA payment resolution and the XURVA e-commerce platform.',
    section: { id: 'projects', label: 'Explore Node.js Projects' },
  },
  'Express.js': {
    context: 'REST API routing and middleware built for MYRAA and XURVA.',
    section: { id: 'projects', label: 'Explore Backend Projects' },
  },
  FastAPI: {
    context: 'Async Python APIs powering AI Evaluation System (VolitionSphere), Nucleus, and FactForge.',
    section: { id: 'projects', label: 'Explore FastAPI Projects' },
  },
  'REST APIs': {
    context: 'End-to-end API design, validation, and integration across internship and hackathon builds.',
    section: { id: 'experience', label: 'View Internship Experience' },
  },
  MongoDB: {
    context: 'Database schema design and data modeling for VolitionSphere AI Evaluation System and XURVA.',
    section: { id: 'experience', label: 'View VolitionSphere Internship' },
  },
  PostgreSQL: {
    context: 'Relational storage for FactForge verification workflows and MYRAA via Supabase Postgres.',
    section: { id: 'projects', label: 'Explore Database Projects' },
  },
  TensorFlow: {
    context: 'Deep learning exploration and computer vision experimentation.',
    section: { id: 'projects', label: 'Explore Vision Projects' },
  },
  'YOLO (v7/v8)': {
    context: 'Object detection in Histori.Ai (YOLOv8 monument recognition, 92% accuracy) and OrthoScan (YOLOv7).',
    section: { id: 'projects', label: 'Explore Vision Projects' },
  },
  ONNX: {
    context: 'Model optimization and CPU/GPU inference benchmarking in OrthoScan.',
    section: { id: 'projects', label: 'View OrthoScan Project' },
  },
  OCR: {
    context: 'Handwritten answer extraction in AI Evaluation System and document analysis in FactForge.',
    section: { id: 'projects', label: 'Explore OCR Projects' },
  },
  'LLM APIs': {
    context: 'Rubric-driven scoring (AI Evaluation System), Gemini Live API (MYRAA), Grok API (FactForge), and context compression (Nucleus).',
    section: { id: 'projects', label: 'Explore GenAI Projects' },
  },
  Supabase: {
    context: 'Postgres persistence and real-time sync used in MYRAA and Study Planner.',
    section: { id: 'projects', label: 'Explore Supabase Projects' },
  },
  Vercel: {
    context: 'Production deployments for AI Evaluation System, MYRAA, Nucleus, FactForge, XURVA, Study Planner, and Badminton Score Counter.',
    section: { id: 'projects', label: 'Explore Live Deployments' },
  },
  Render: {
    context: 'Backend service hosting and deployment workflows.',
    section: { id: 'projects', label: 'Explore Projects' },
  },
  Git: {
    context: 'Version control across solo builds, hackathon teams, and internship development.',
    section: { id: 'projects', label: 'Explore Projects' },
  },
  GitHub: {
    context: 'Source code hosting and collaboration across featured projects and open repositories.',
    section: { id: 'projects', label: 'Explore Projects' },
  },
  'VS Code': {
    context: 'Primary IDE for full-stack TypeScript/React and Python AI development.',
    section: null,
  },
  Postman: {
    context: 'API request testing and endpoint verification during backend development.',
    section: null,
  },
  'Event Planning': {
    context: 'Planned and coordinated Linpack Club events (December 2024 & February 2026) and NSS community outreach.',
    section: { id: 'experience', label: 'View Leadership Experience' },
  },
  'Public Speaking & Anchoring': {
    context: 'Served as the anchor for the entire two-day Linpack Club event in December 2024, managing stage proceedings and audience engagement.',
    section: { id: 'experience', label: 'View Linpack Club Details' },
  },
  'Team Leadership': {
    context: 'Team Lead for Team Rudra (InnovaHack Finalist), NSS Press Lead, and Team PANTHERS contributor (Paytm Build for India Finalist).',
    section: { id: 'achievements', label: 'View Recognition' },
  },
  'Problem Solving': {
    context: 'Applied under real constraints across PromptX (Winner), Paytm Build for India (Finalist), Linpack (1st Runner-Up), and InnovaHack (Finalist).',
    section: { id: 'achievements', label: 'View Hackathons' },
  },
};

const EngineeringToolkit = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  const visibleGroups =
    selectedCategory === 'All'
      ? toolkitData
      : toolkitData.filter((group) => group.category === selectedCategory);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category !== 'All' && selectedSkill) {
      const group = toolkitData.find((item) => item.category === category);
      if (group && !group.skills.includes(selectedSkill.name)) {
        setSelectedSkill(null);
      }
    }
  };

  const handleSkillClick = (skill, category) => {
    setSelectedSkill((prev) =>
      prev?.name === skill ? null : { name: skill, category }
    );
  };

  useEffect(() => {
    if (!selectedSkill) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedSkill(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedSkill]);

  const activeDetail = selectedSkill ? skillDetails[selectedSkill.name] : null;

  return (
    <section
      id="toolkit"
      className="w-full bg-deep-dark text-off-white py-28 px-6 md:px-12 border-t border-off-white/10"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-off-white/20 pb-6 gap-4">
          <div>
            <span className="text-accent text-sm font-semibold tracking-widest-lg uppercase mb-3 block">
              Section 04
            </span>
            <h2 className="text-5xl md:text-6xl font-serif">
              ENGINEERING
              <br />
              TOOLKIT
            </h2>
          </div>
          <p className="text-xs uppercase tracking-widest font-semibold text-off-white/40 max-w-xs md:text-right">
            Select a category or skill to inspect where it was applied.
          </p>
        </div>

        {/* Category Selector */}
        <div
          className="mb-10 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter toolkit by category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'All'}
            onClick={() => handleCategoryChange('All')}
            className={`px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-widest rounded-sm border transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-deep-dark ${
              selectedCategory === 'All'
                ? 'bg-accent text-off-white border-accent'
                : 'border-off-white/15 text-off-white/65 hover:border-off-white/40 hover:text-off-white'
            }`}
          >
            All ({toolkitData.length})
          </button>

          {toolkitData.map((group) => {
            const isActive = selectedCategory === group.category;
            return (
              <button
                key={group.category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(group.category)}
                className={`px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-widest rounded-sm border transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-deep-dark ${
                  isActive
                    ? 'bg-accent text-off-white border-accent'
                    : 'border-off-white/15 text-off-white/65 hover:border-off-white/40 hover:text-off-white'
                }`}
              >
                {group.category}
              </button>
            );
          })}
        </div>

        {/* Compact Categorized Badge Groupings */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            className={
              selectedCategory === 'All'
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'
                : 'grid grid-cols-1 max-w-2xl gap-6'
            }
          >
            {visibleGroups.map((group) => {
              const isFocusedCategory = selectedCategory === group.category;
              return (
                <div
                  key={group.category}
                  className={`border p-5 rounded-sm bg-off-white/[0.02] transition-colors duration-200 ${
                    isFocusedCategory
                      ? 'border-accent/50 bg-off-white/[0.04]'
                      : 'border-off-white/10 hover:border-off-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4 pb-2 border-b border-off-white/10">
                    <button
                      type="button"
                      onClick={() =>
                        handleCategoryChange(isFocusedCategory ? 'All' : group.category)
                      }
                      aria-label={
                        isFocusedCategory
                          ? `Show all categories instead of ${group.category}`
                          : `Filter to ${group.category}`
                      }
                      className="text-xs font-mono font-semibold tracking-widest uppercase text-accent hover:text-off-white transition-colors cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                    >
                      {group.category}
                    </button>
                    <span className="text-[10px] font-mono text-off-white/30">
                      {group.skills.length}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => {
                      const isSkillSelected = selectedSkill?.name === skill;
                      return (
                        <button
                          key={skill}
                          type="button"
                          aria-pressed={isSkillSelected}
                          onClick={() => handleSkillClick(skill, group.category)}
                          className={`text-xs font-mono px-2.5 py-1 rounded border transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1 focus-visible:ring-offset-deep-dark ${
                            isSkillSelected
                              ? 'bg-accent text-off-white border-accent'
                              : 'bg-off-white/5 text-off-white/90 border-off-white/10 hover:border-accent/70 hover:text-off-white hover:bg-off-white/10'
                          }`}
                        >
                          {skill}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Optional Selected Skill Context Panel */}
        <AnimatePresence>
          {selectedSkill && activeDetail && (
            <motion.div
              key={selectedSkill.name}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
              className="mt-8 border border-accent/40 bg-off-white/[0.03] p-5 md:p-6 rounded-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-accent font-semibold">
                    {selectedSkill.category}
                  </span>
                  <span className="text-off-white/25">/</span>
                  <span className="font-serif text-xl text-off-white">
                    {selectedSkill.name}
                  </span>
                </div>
                <p className="text-sm text-off-white/75 font-light leading-relaxed max-w-3xl">
                  {activeDetail.context}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                {activeDetail.section && (
                  <button
                    type="button"
                    onClick={() => scrollToSection(activeDetail.section.id)}
                    className="px-4 py-2 text-[11px] font-mono uppercase tracking-widest border border-accent/60 text-off-white hover:bg-accent transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {activeDetail.section.label} &rarr;
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  aria-label="Close skill context"
                  className="text-[11px] font-mono uppercase tracking-widest text-off-white/50 hover:text-off-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent px-2 py-1"
                >
                  Clear &times;
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default EngineeringToolkit;
