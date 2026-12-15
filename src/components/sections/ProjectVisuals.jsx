import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const ScreenshotImage = ({
  src,
  alt,
  caption,
  className = '',
  lazy = true,
  initial,
  animate,
  exit,
  transition,
  drag,
  dragConstraints,
  dragElastic,
  onDragEnd,
}) => {
  const [status, setStatus] = useState('loading');
  const imgRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete) {
      setStatus(img.naturalWidth > 0 ? 'loaded' : 'error');
    } else {
      setStatus('loading');
    }
  }, [src]);

  if (status === 'error') {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#141414] text-off-white/75">
        <span className="text-[10px] font-mono uppercase tracking-widest text-accent mb-2">
          Preview Unavailable
        </span>
        <span className="text-xs font-serif text-off-white/80 max-w-xs">{caption}</span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      {status === 'loading' && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-[#1a1a1a] flex items-center justify-center ${
            shouldReduceMotion ? '' : 'animate-pulse'
          }`}
        >
          <span className="text-[10px] font-mono uppercase tracking-widest text-white/40">
            Loading preview…
          </span>
        </div>
      )}
      <motion.img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={lazy ? 'lazy' : 'eager'}
        decoding="async"
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
        initial={initial}
        animate={{
          ...(animate || {}),
          opacity: status === 'loaded' ? (animate?.opacity ?? 1) : 0,
        }}
        exit={exit}
        transition={transition}
        drag={drag}
        dragConstraints={dragConstraints}
        dragElastic={dragElastic}
        onDragEnd={onDragEnd}
        className={className}
      />
    </div>
  );
};

// Visual 1: AI Evaluation System - OCR & AI Grading Sheet
export const AiEvaluationVisual = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="w-full h-full min-h-[280px] bg-gradient-to-br from-[#1a1a1a] to-[#111111] p-6 flex flex-col justify-between text-off-white relative overflow-hidden select-none border border-white/10 rounded-sm">
      {/* Subtle Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#7A1F2B_1px,transparent_1px)] [background-size:16px_16px] opacity-25 transition-opacity duration-500 group-hover/visual:opacity-40" />

      {/* Header status (left-padded to clear Fig. badge) */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3 pl-16 gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-2 h-2 rounded-full bg-emerald-400 shrink-0 ${
              shouldReduceMotion ? '' : 'animate-pulse'
            }`}
          />
          <span className="text-[10px] uppercase font-mono tracking-widest text-white/70 truncate">
            OCR Engine: Active
          </span>
        </div>
        <span className="text-[10px] font-mono uppercase bg-[#7A1F2B]/60 text-white px-2 py-0.5 rounded border border-[#7A1F2B] shrink-0">
          100 Papers Batch
        </span>
      </div>

      {/* Center Mock Answer Sheet with OCR Bounding Boxes */}
      <div className="relative z-10 my-auto py-2 transition-transform duration-700 ease-out group-hover/visual:scale-[1.02]">
        <div className="bg-white/5 border border-white/10 rounded p-4 relative backdrop-blur-sm">
          {/* Animated Scan Line */}
          {!shouldReduceMotion && (
            <motion.div
              className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#7A1F2B] to-transparent z-20"
              animate={{ top: ['0%', '100%', '0%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}

          <div className="flex items-center justify-between mb-3 text-[11px] font-mono text-white/50 border-b border-white/5 pb-2">
            <span>DOC: EXAM_PAPER_#042</span>
            <span className="text-emerald-400 font-semibold">CONFIDENCE: 98.4%</span>
          </div>

          {/* Answer Lines with Detection Boxes */}
          <div className="space-y-2">
            <div className="relative p-1.5 rounded border border-emerald-500/40 bg-emerald-500/5 flex items-center justify-between">
              <span className="text-xs font-serif italic text-white/90">
                "The transformer model uses multi-head self-attention..."
              </span>
              <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded ml-2 shrink-0">
                Score: 5/5
              </span>
            </div>

            <div className="relative p-1.5 rounded border border-[#7A1F2B]/60 bg-[#7A1F2B]/10 flex items-center justify-between">
              <span className="text-xs font-serif italic text-white/80">
                "Gradient descent optimizes loss by taking iterative steps..."
              </span>
              <span className="text-[10px] font-mono bg-[#7A1F2B]/40 text-amber-200 px-1.5 py-0.5 rounded ml-2 shrink-0">
                Score: 4.5/5
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Architecture Stats */}
      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-white/60 pt-3 border-t border-white/10">
        <span>PIPELINE: OCR → LLM → TEACHER VERIFY</span>
        <span className="text-[#c75d69]">MODE: HUMAN-IN-THE-LOOP</span>
      </div>
    </div>
  );
};

// Visual 2: MYRAA - Paytm Build for India AI Hackathon (Finalist)
export const MyraaPaytmVisual = () => (
  <div className="w-full h-full min-h-[280px] bg-gradient-to-br from-[#171214] to-[#0f0d0e] p-6 flex flex-col justify-between text-off-white relative overflow-hidden select-none border border-[#7A1F2B]/40 rounded-sm">
    <div className="absolute inset-0 bg-[radial-gradient(#7A1F2B_1px,transparent_1px)] [background-size:18px_18px] opacity-25 transition-opacity duration-500 group-hover/visual:opacity-40" />

    {/* Header Status (padded left to clear Fig. badge) */}
    <div className="relative z-10 flex items-center justify-end border-b border-white/10 pb-3 gap-2 pl-16">
      <span className="text-[10px] uppercase font-mono tracking-wider text-white/70 hidden sm:inline">
        10 Indian Languages · Gemini Live
      </span>
      <span className="text-[10px] font-mono uppercase bg-[#7A1F2B] text-white px-2.5 py-0.5 rounded border border-[#c75d69]/40 font-semibold">
        FINALIST · Team PANTHERS
      </span>
    </div>

    {/* Center Autonomous Verification & Guardrail Pipeline */}
    <div className="relative z-10 my-auto py-2 space-y-2.5 transition-transform duration-700 ease-out group-hover/visual:scale-[1.02]">
      <div className="bg-white/5 border border-white/10 rounded p-3 backdrop-blur-sm">
        <div className="flex items-center justify-between text-[10px] font-mono text-white/50 border-b border-white/10 pb-1.5 mb-2">
          <span>THEME: AUTONOMOUS AI TEAMMATES</span>
          <span className="text-sky-300">PAYTM AI HACKATHON 2026</span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-left mb-2">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <div className="text-[9px] font-mono text-white/50 uppercase">Switch vs Ledger Check</div>
            <div className="text-[11px] font-serif text-white mt-0.5">Dual-Side Verification</div>
            <div className="text-[9px] font-mono text-amber-300 mt-1">Screenshot ≠ Proof (R27)</div>
          </div>
          <div className="bg-black/30 p-2 rounded border border-[#7A1F2B]/40">
            <div className="text-[9px] font-mono text-[#e27380] uppercase">Policy Guardrails</div>
            <div className="text-[11px] font-serif text-white mt-0.5">Deterministic Tiers</div>
            <div className="text-[9px] font-mono text-rose-300 mt-1">Refunds Blocked in Code</div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono bg-[#7A1F2B]/20 border border-[#7A1F2B]/40 rounded px-2.5 py-1.5">
          <span className="text-white/85">Complaint Case: MYR-2026</span>
          <span className="text-emerald-300">Ops Console + Playwright Bot</span>
        </div>
      </div>
    </div>

    {/* Footer Stack */}
    <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-white/60 pt-3 border-t border-white/10">
      <span>GEMINI LIVE • EXPRESS • WS</span>
      <span className="text-[#e27380]">SUPABASE • HUMAN COPILOT</span>
    </div>
  </div>
);

// Visual 3: Nucleus - GenAI Context Compression Engine
export const NucleusVisual = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="w-full h-full min-h-[280px] bg-gradient-to-br from-[#0d131f] to-[#080b12] p-6 flex flex-col justify-between text-off-white relative overflow-hidden select-none border border-cyan-900/40 rounded-sm">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#152033_1px,transparent_1px),linear-gradient(to_bottom,#152033_1px,transparent_1px)] bg-[size:24px_24px] opacity-40" />

      <div className="relative z-10 flex items-center justify-between border-b border-cyan-800/30 pb-3 pl-16 gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-2 h-2 rounded-full bg-cyan-400 shrink-0 ${
              shouldReduceMotion ? '' : 'animate-ping'
            }`}
          />
          <span className="text-[10px] uppercase font-mono tracking-widest text-cyan-200 truncate">
            Nucleus Engine v2.0
          </span>
        </div>
        <span className="text-[10px] font-mono bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded border border-amber-500/40 shrink-0">
          InnovaHack Finalist
        </span>
      </div>

      {/* Two-Stage Compression Flow */}
      <div className="relative z-10 my-auto py-2 transition-transform duration-700 ease-out group-hover/visual:scale-[1.02]">
        <div className="grid grid-cols-3 gap-2 items-center text-center">
          {/* Stage 1: Input */}
          <div className="bg-cyan-950/40 border border-cyan-700/30 rounded p-3">
            <div className="text-[10px] font-mono text-cyan-400 uppercase mb-1">Raw Context</div>
            <div className="text-lg font-serif font-semibold text-white">200,000</div>
            <div className="text-[9px] text-white/50 font-mono">chars window</div>
          </div>

          {/* Arrow & Compressor Core */}
          <div className="flex flex-col items-center">
            <motion.div
              className="w-10 h-10 rounded-full border border-dashed border-cyan-400/70 bg-cyan-500/10 flex items-center justify-center mb-1"
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={shouldReduceMotion ? undefined : { duration: 12, repeat: Infinity, ease: 'linear' }}
            >
              <div className="w-3.5 h-3.5 rounded-full border border-cyan-300" />
            </motion.div>
            <span className="text-[9px] font-mono uppercase text-cyan-300">2-Stage Chunk</span>
          </div>

          {/* Stage 2: Optimized Output */}
          <div className="bg-emerald-950/40 border border-emerald-600/40 rounded p-3">
            <div className="text-[10px] font-mono text-emerald-400 uppercase mb-1">Preserved</div>
            <div className="text-lg font-serif font-semibold text-emerald-200">99.2%</div>
            <div className="text-[9px] text-white/50 font-mono">semantic recall</div>
          </div>
        </div>

        <div className="mt-3 bg-white/5 border border-white/10 rounded px-3 py-1.5 flex items-center justify-between text-[10px] font-mono">
          <span className="text-white/60">Capacity Multiplier:</span>
          <span className="text-cyan-300 font-semibold">500 → 200,000 Chars (400x)</span>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-white/60 pt-3 border-t border-cyan-800/30">
        <span>STACK: FASTAPI + PYDANTIC</span>
        <span className="text-cyan-300">EMBEDDING CHUNKER</span>
      </div>
    </div>
  );
};

// Visual 4: FactForge - Multi-Agent Fact Verification System
export const FactForgeVisual = () => (
  <div className="w-full h-full min-h-[280px] bg-gradient-to-br from-[#12161f] to-[#0c0d12] p-6 flex flex-col justify-between text-off-white relative overflow-hidden select-none border border-violet-900/30 rounded-sm">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-900/20 via-transparent to-transparent opacity-50 transition-opacity duration-500 group-hover/visual:opacity-80" />

    <div className="relative z-10 flex items-center justify-end border-b border-white/10 pb-3 gap-2 pl-16">
      <span className="text-[10px] uppercase font-mono tracking-wider text-violet-300 hidden sm:inline">
        Multi-Agent Swarm
      </span>
      <span className="text-[10px] font-mono bg-violet-500/20 text-violet-200 px-2 py-0.5 rounded border border-violet-500/30">
        Capstone · Grok API + OCR
      </span>
    </div>

    {/* Multi-Agent Architecture Graph */}
    <div className="relative z-10 my-auto py-2 transition-transform duration-700 ease-out group-hover/visual:scale-[1.02]">
      <div className="space-y-2">
        <div className="flex items-center justify-between bg-white/5 border border-white/10 rounded p-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-violet-400 font-mono text-[10px]">AGENT A</span>
            <span className="text-white/90 font-medium">Research & Retrieval</span>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Indexed</span>
        </div>

        <div className="flex items-center justify-between bg-white/5 border border-white/10 rounded p-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-violet-400 font-mono text-[10px]">AGENT B</span>
            <span className="text-white/90 font-medium">Verification & Cross-Check</span>
          </div>
          <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">Verified</span>
        </div>

        <div className="flex items-center justify-between bg-[#7A1F2B]/20 border border-[#7A1F2B]/50 rounded p-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-[#e27380] font-mono text-[10px]">SYNTHESIS</span>
            <span className="text-white font-medium">Confidence Scoring Engine</span>
          </div>
          <span className="text-[10px] font-mono text-white font-bold bg-[#7A1F2B] px-2 py-0.5 rounded">94.8% Score</span>
        </div>
      </div>
    </div>

    <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-white/60 pt-3 border-t border-white/10">
      <span>CENTRALIZED ORCHESTRATION</span>
      <span className="text-violet-300">STRUCTURED LOGGING</span>
    </div>
  </div>
);

const ScreenshotGalleryVisual = ({
  screens,
  projectLabel,
  badgeText,
  badgeClassName,
  containerClassName,
  patternClassName,
  footerText,
  viewportBgClass = 'bg-[#111111]',
  activeTabClassName = 'bg-[#7A1F2B] text-white border-[#c75d69]/60 font-semibold',
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const current = screens[activeIndex];

  const prev = (e) => {
    e.stopPropagation();
    setActiveIndex((i) => (i - 1 + screens.length) % screens.length);
  };
  const next = (e) => {
    e.stopPropagation();
    setActiveIndex((i) => (i + 1) % screens.length);
  };

  return (
    <div
      className={`w-full h-full min-h-[280px] p-4 md:p-5 flex flex-col justify-between text-off-white relative overflow-hidden select-none rounded-sm ${containerClassName}`}
    >
      <div className={`absolute inset-0 ${patternClassName}`} />

      {/* Top Bar (left padded to clear Fig. badge) */}
      <div className="relative z-10 flex items-center justify-end gap-2 border-b border-white/10 pb-2.5 pl-16">
        <span className="text-[10px] font-mono uppercase tracking-wider text-white/60 hidden sm:inline">
          {projectLabel} · {activeIndex + 1}/{screens.length}
        </span>
        <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${badgeClassName}`}>
          {badgeText}
        </span>
      </div>

      {/* Live Screenshot Viewport */}
      <div className="relative z-10 my-auto py-2">
        <div
          className={`relative w-full aspect-[16/9] rounded overflow-hidden border border-white/15 shadow-lg ${viewportBgClass}`}
        >
          <AnimatePresence mode="wait">
            <ScreenshotImage
              key={current.id}
              src={current.src}
              alt={`${projectLabel} — ${current.caption}`}
              caption={current.caption}
              lazy={true}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.35, scale: 1.01 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.35 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover/visual:scale-[1.03]"
            />
          </AnimatePresence>

          <button
            type="button"
            onClick={prev}
            aria-label="Previous screenshot"
            className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-7 sm:h-7 rounded-full bg-deep-dark/80 hover:bg-accent active:scale-95 text-white text-sm sm:text-xs flex items-center justify-center backdrop-blur-sm border border-white/15 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next screenshot"
            className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-7 sm:h-7 rounded-full bg-deep-dark/80 hover:bg-accent active:scale-95 text-white text-sm sm:text-xs flex items-center justify-center backdrop-blur-sm border border-white/15 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            ›
          </button>

          <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between pointer-events-none">
            <span className="text-[10px] font-mono bg-deep-dark/85 text-white/90 px-2 py-0.5 rounded backdrop-blur-sm border border-white/10 truncate max-w-full">
              {current.caption}
            </span>
          </div>
        </div>
      </div>

      {/* Screen Switcher Tabs */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-white/10">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={`${projectLabel} screenshots`}>
          {screens.map((screen, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={screen.id}
                type="button"
                aria-pressed={isActive}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex(idx);
                }}
                className={`text-[10px] font-mono uppercase tracking-wider min-h-[32px] sm:min-h-0 px-2.5 py-1 sm:px-2 sm:py-0.5 rounded border transition-all active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isActive
                    ? activeTabClassName
                    : 'bg-white/5 text-white/65 border-white/10 hover:text-white hover:border-white/25'
                }`}
              >
                {screen.label}
              </button>
            );
          })}
        </div>
        <span className="text-[9px] font-mono uppercase tracking-widest text-white/45 hidden sm:inline">
          {footerText}
        </span>
      </div>
    </div>
  );
};

const XURVA_SCREENS = [
  {
    id: 'storefront',
    label: 'Storefront',
    src: '/xurva-storefront.jpg',
    caption: 'Editorial Hero & Brand Landing Page',
  },
  {
    id: 'catalog',
    label: 'Catalog',
    src: '/xurva-catalog.jpg',
    caption: 'Multi-Category Search & Product Grid',
  },
  {
    id: 'product',
    label: 'Product',
    src: '/xurva-product.jpg',
    caption: 'Variant Selection, Ratings & Cart Controls',
  },
  {
    id: 'checkout',
    label: 'Checkout',
    src: '/xurva-checkout.png',
    caption: 'Stripe Payment Gateway & Order Summary',
  },
];

// Visual 5: Full-Stack E-Commerce Platform (XURVA)
export const EcommerceVisual = () => (
  <ScreenshotGalleryVisual
    screens={XURVA_SCREENS}
    projectLabel="XURVA UI"
    badgeText="1st Runner-Up · Linpack"
    badgeClassName="bg-[#7A1F2B] text-white border-[#c75d69]/40"
    containerClassName="bg-gradient-to-br from-[#1a1415] to-[#111111] border border-rose-900/30"
    patternClassName="bg-[radial-gradient(#7A1F2B_1px,transparent_1px)] [background-size:20px_20px] opacity-20"
    viewportBgClass="bg-[#f7f5f2]"
    footerText="MERN • Stripe"
  />
);

const STUDY_PLANNER_SCREENS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    src: '/studyplanner-dashboard.png',
    caption: 'Academic Overview, Stats & Weekly Schedule',
  },
  {
    id: 'timer',
    label: 'Timetable',
    src: '/studyplanner-timer.png',
    caption: 'Drag-and-Drop Timetable & 25:00 Pomodoro Timer',
  },
  {
    id: 'assignments',
    label: 'Assignments',
    src: '/studyplanner-assignments.png',
    caption: 'Priority Assignment & Subtask Progress Tracker',
  },
  {
    id: 'grades',
    label: 'Grades',
    src: '/studyplanner-grades.png',
    caption: 'Weighted Course Grade Calculator & Predictor',
  },
];

// Visual 6: Smart Study Planner
export const StudyPlannerVisual = () => (
  <ScreenshotGalleryVisual
    screens={STUDY_PLANNER_SCREENS}
    projectLabel="StudyPlanner UI"
    badgeText="PromptX Winner (75 Min)"
    badgeClassName="bg-emerald-500/20 text-emerald-200 border-emerald-500/40"
    containerClassName="bg-gradient-to-br from-[#121816] to-[#0d1210] border border-emerald-900/30"
    patternClassName="bg-[linear-gradient(to_right,#1b2b22_1px,transparent_1px),linear-gradient(to_bottom,#1b2b22_1px,transparent_1px)] bg-[size:20px_20px] opacity-30"
    viewportBgClass="bg-[#111111]"
    activeTabClassName="bg-emerald-500/25 text-emerald-100 border-emerald-400/60 font-semibold"
    footerText="Next.js • Supabase"
  />
);

// Visual 7: Histori.Ai - Heritage & Monument Discovery
export const HistoriAiVisual = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="w-full h-full min-h-[280px] bg-gradient-to-br from-[#171511] to-[#0e0d0b] p-6 flex flex-col justify-between text-off-white relative overflow-hidden select-none border border-amber-900/30 rounded-sm">
      <div className="absolute inset-0 bg-[radial-gradient(#c29343_1px,transparent_1px)] [background-size:20px_20px] opacity-20" />

      <div className="relative z-10 flex items-center justify-between border-b border-amber-800/30 pb-3 pl-16 gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-2 h-2 rounded-full bg-amber-400 shrink-0 ${
              shouldReduceMotion ? '' : 'animate-ping'
            }`}
          />
          <span className="text-[10px] uppercase font-mono tracking-widest text-amber-300 truncate">
            YOLOv8 Vision HUD
          </span>
        </div>
        <span className="text-[10px] font-mono bg-amber-500/20 text-amber-200 px-2 py-0.5 rounded border border-amber-500/40 shrink-0">
          Role: Frontend Developer
        </span>
      </div>

      {/* Augmented Viewfinder */}
      <div className="relative z-10 my-auto py-2 transition-transform duration-700 ease-out group-hover/visual:scale-[1.02]">
        <div className="border border-dashed border-amber-500/40 rounded p-3 relative bg-black/30 backdrop-blur-sm">
          {/* Viewfinder Target Reticle */}
          <div className="flex justify-between items-start mb-2">
            <span className="text-[9px] font-mono text-amber-400">TARGET: MONUMENT_FACADE</span>
            <span className="text-[9px] font-mono bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded border border-emerald-500/40">
              92% ACCURACY
            </span>
          </div>

          {/* 3D Wireframe / Landmark representation */}
          <div className="h-16 border border-amber-400/30 bg-amber-500/5 rounded flex items-center justify-center relative overflow-hidden">
            <div className="text-center">
              <span className="text-xs font-serif tracking-widest uppercase text-amber-200 block">
                Interactive 3D Mesh
              </span>
              <span className="text-[9px] font-mono text-white/50">Three.js + R3F Canvas</span>
            </div>
            <div className="absolute bottom-1 right-2 text-[8px] font-mono text-white/40">
              GPS: 28.6129° N, 77.2295° E
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-white/70">
            <span>AI ITINERARY PLANNER</span>
            <span className="text-amber-300">GOOGLE MAPS API</span>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-white/60 pt-3 border-t border-amber-800/30">
        <span>REACT • THREE.JS • OPENAI API</span>
        <span className="text-amber-300">CONVERSATIONAL AI</span>
      </div>
    </div>
  );
};

// Visual 8: OrthoScan - AI-Based Orthopedic Image Analysis
export const OrthoScanVisual = () => (
  <div className="w-full h-full min-h-[280px] bg-gradient-to-br from-[#10141a] to-[#0a0d12] p-6 flex flex-col justify-between text-off-white relative overflow-hidden select-none border border-sky-900/40 rounded-sm">
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#142033_1px,transparent_1px),linear-gradient(to_bottom,#142033_1px,transparent_1px)] bg-[size:16px_16px] opacity-30" />

    <div className="relative z-10 flex items-center justify-between border-b border-sky-800/30 pb-3 pl-16 gap-2">
      <div className="flex items-center gap-2 min-w-0">
        <span className="w-2 h-2 rounded-full bg-sky-400 shrink-0" />
        <span className="text-[10px] uppercase font-mono tracking-widest text-sky-300 truncate">
          Medical CV Pipeline
        </span>
      </div>
      <span className="text-[10px] font-mono bg-sky-500/20 text-sky-200 px-2 py-0.5 rounded border border-sky-500/40 shrink-0">
        ONNX Runtime
      </span>
    </div>

    {/* X-Ray Detection Box Visual */}
    <div className="relative z-10 my-auto py-2 transition-transform duration-700 ease-out group-hover/visual:scale-[1.02]">
      <div className="bg-black/50 border border-sky-500/30 rounded p-3 relative">
        <div className="flex justify-between items-center text-[10px] font-mono text-sky-300 mb-2">
          <span>SCAN: ORTHOPEDIC_RAD_08</span>
          <span className="text-emerald-400">INFERENCE: 14ms</span>
        </div>

        {/* Diagnostic Bounding Box */}
        <div className="border border-dashed border-sky-400/80 bg-sky-500/10 p-3 rounded relative">
          <div className="absolute -top-2 left-2 bg-sky-950 text-sky-300 text-[8px] font-mono px-1 border border-sky-400/60 rounded">
            REGION OF INTEREST: JOINT_ALIGNMENT
          </div>
          <div className="flex justify-between items-center text-xs font-mono text-white/90">
            <span>Model: YOLOv7-Custom</span>
            <span className="text-sky-300 font-bold">FP16 Optimized</span>
          </div>
          <div className="text-[10px] text-white/50 font-serif italic mt-1">
            Optimized neural inference pipeline for orthopedic diagnostic exploration.
          </div>
        </div>
      </div>
    </div>

    <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-white/60 pt-3 border-t border-sky-800/30">
      <span>YOLOV7 • PYTHON • ONNX</span>
      <span className="text-sky-300">DEPLOYMENT OPTIMIZED</span>
    </div>
  </div>
);

// Visual 9: Badminton Score Counter
export const BadmintonVisual = () => (
  <div className="w-full h-full min-h-[280px] bg-gradient-to-br from-[#151c17] to-[#0e1410] p-6 flex flex-col justify-between text-off-white relative overflow-hidden select-none border border-emerald-900/30 rounded-sm">
    <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:20px_20px] opacity-20" />

    <div className="relative z-10 flex items-center justify-between border-b border-emerald-800/30 pb-3 pl-16 gap-2">
      <div className="flex items-center gap-2 min-w-0">
        <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
        <span className="text-[10px] uppercase font-mono tracking-widest text-emerald-300 truncate">
          Match Tracker
        </span>
      </div>
      <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-200 px-2 py-0.5 rounded border border-emerald-500/40 shrink-0">
        Live Match UI
      </span>
    </div>

    {/* Scoreboard Visual */}
    <div className="relative z-10 my-auto py-2 transition-transform duration-700 ease-out group-hover/visual:scale-[1.02]">
      <div className="bg-white/5 border border-white/10 rounded p-4">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div className="bg-black/30 p-2.5 rounded border border-white/5">
            <div className="text-[10px] font-mono text-white/60 uppercase">Player 1</div>
            <div className="text-3xl font-serif font-bold text-white mt-1">21</div>
            <div className="text-[9px] font-mono text-emerald-400 mt-1">● Serving</div>
          </div>
          <div className="bg-black/30 p-2.5 rounded border border-white/5">
            <div className="text-[10px] font-mono text-white/60 uppercase">Player 2</div>
            <div className="text-3xl font-serif font-bold text-white/70 mt-1">18</div>
            <div className="text-[9px] font-mono text-white/40 mt-1">Game 1</div>
          </div>
        </div>
      </div>
    </div>

    <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-white/60 pt-3 border-t border-emerald-800/30">
      <span>REACT • TAILWIND CSS • VERCEL</span>
      <span className="text-emerald-300">INSTANT SCORE RESET</span>
    </div>
  </div>
);

// Dedicated Interactive Gallery for Stage 2 Modal Case Studies
const ModalScreenshotGallery = ({ screens, projectTitle }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const shouldReduceMotion = useReducedMotion();

  const safeIndex = activeIndex < screens.length ? activeIndex : 0;
  const current = screens[safeIndex];
  const hasMultiple = screens.length > 1;

  const goToIndex = (targetIdx) => {
    if (targetIdx === safeIndex) return;
    setDirection(targetIdx > safeIndex ? 1 : -1);
    setActiveIndex(targetIdx);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((i) => (i - 1 + screens.length) % screens.length);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((i) => (i + 1) % screens.length);
  };

  const handleDragEnd = (_, info) => {
    if (!hasMultiple || shouldReduceMotion) return;
    if (info.offset.x < -45) {
      handleNext();
    } else if (info.offset.x > 45) {
      handlePrev();
    }
  };

  return (
    <div className="w-full bg-[#111111] text-off-white border border-deep-dark/20 rounded-sm overflow-hidden">
      {/* Main Image Stage */}
      <div className="relative w-full aspect-[16/9] max-h-[440px] bg-[#141414] overflow-hidden flex items-center justify-center">
        <AnimatePresence mode="wait" custom={direction}>
          <ScreenshotImage
            key={current.id}
            src={current.src}
            alt={`${projectTitle} — ${current.caption}`}
            caption={current.caption}
            lazy={false}
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0.25, x: direction > 0 ? 24 : -24 }
            }
            animate={{ opacity: 1, x: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0.25, x: direction > 0 ? -24 : 24 }
            }
            transition={{ duration: shouldReduceMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
            drag={hasMultiple && !shouldReduceMotion ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={handleDragEnd}
            className={`w-full h-full object-contain select-none ${
              hasMultiple && !shouldReduceMotion ? 'cursor-grab active:cursor-grabbing' : ''
            }`}
          />
        </AnimatePresence>

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous screenshot"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-deep-dark/85 hover:bg-accent active:scale-95 text-off-white flex items-center justify-center border border-white/20 backdrop-blur-sm transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next screenshot"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-deep-dark/85 hover:bg-accent active:scale-95 text-off-white flex items-center justify-center border border-white/20 backdrop-blur-sm transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              ›
            </button>
          </>
        )}
      </div>

      {/* Caption & Indicator Strip */}
      <div className="px-4 py-3 border-t border-white/10 bg-deep-dark flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          {hasMultiple && (
            <span className="text-[10px] font-mono uppercase tracking-widest text-accent font-semibold shrink-0">
              {safeIndex + 1} / {screens.length}
            </span>
          )}
          <span className="text-xs font-serif text-off-white/90 truncate">
            {current.caption}
          </span>
        </div>

        {hasMultiple && (
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Screenshot selector">
              {screens.map((screen, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    aria-label={`View ${screen.label} screenshot`}
                    aria-pressed={isActive}
                    onClick={() => goToIndex(idx)}
                    className={`text-[10px] font-mono uppercase tracking-wider min-h-[36px] sm:min-h-0 px-2.5 py-1.5 sm:px-2 sm:py-0.5 rounded-sm border transition-all active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      isActive
                        ? 'bg-accent text-off-white border-accent'
                        : 'bg-white/5 text-white/65 border-white/10 hover:text-white hover:border-white/30'
                    }`}
                  >
                    {screen.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const XurvaModalGallery = () => (
  <ModalScreenshotGallery screens={XURVA_SCREENS} projectTitle="XURVA" />
);

export const StudyPlannerModalGallery = () => (
  <ModalScreenshotGallery screens={STUDY_PLANNER_SCREENS} projectTitle="Study Planner" />
);
