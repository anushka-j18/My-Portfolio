import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { scrollToSection } from '../../utils/scroll';
import {
  AiEvaluationVisual,
  MyraaPaytmVisual,
  NucleusVisual,
  FactForgeVisual,
  EcommerceVisual,
  StudyPlannerVisual,
  HistoriAiVisual,
  OrthoScanVisual,
  BadmintonVisual,
  XurvaModalGallery,
  StudyPlannerModalGallery,
} from './ProjectVisuals';

const FILTER_CATEGORIES = [
  'All Projects',
  'AI / GenAI',
  'Full Stack',
  'Computer Vision',
];

const projects = [
  {
    id: '01',
    title: 'AI Evaluation System',
    subtitle: 'AI-Powered Answer Sheet Evaluation System',
    filterCategories: ['AI / GenAI', 'Full Stack'],
    note: 'VolitionSphere Internship • Solo Project',
    description:
      'Full-stack AI platform automating handwritten answer-sheet evaluation using OCR and LLMs, featuring role-based teacher review workflows and verified scoring.',
    problem:
      'Manual grading across large batches of handwritten exam sheets is time-consuming, while automated OCR extraction must handle varied handwriting and prevent LLM scoring drift.',
    approach:
      'Built an end-to-end Next.js/React and FastAPI application backed by MongoDB that pairs automated OCR extraction with rubric-driven LLM evaluation, low-confidence human review fallbacks, and a role-based teacher dashboard validated on 100 test papers.',
    achievement: 'Solo End-to-End Internship Platform • VolitionSphere',
    contribution:
      'Solo full-stack developer with complete end-to-end ownership across Next.js/React frontend modules, FastAPI REST APIs, MongoDB schema design, OCR-to-LLM evaluation logic, and testing across 100 test papers.',
    tech: ['Next.js', 'React.js', 'FastAPI', 'Python', 'MongoDB', 'OCR', 'LLM APIs'],
    highlights: [
      'Solo full-stack development with end-to-end ownership across frontend, backend APIs, and MongoDB schemas.',
      'Automated OCR extraction pipeline and rubric-driven LLM scoring validated on 100 test papers.',
      'Role-based teacher dashboard with manual score verification, feedback overrides, and batch export.',
    ],
    extendedFeatures: [
      'Configurable grading modes tailored for various subject rubrics.',
      'Automated fallback mechanisms ensuring human review on low-confidence extractions.',
    ],
    challenges: [
      'Extracting handwritten answers reliably across diverse handwriting styles.',
      'Strict rubric prompt engineering to prevent model hallucination and grading drift.',
      'Architecting scalable MongoDB collections for teachers, students, and evaluation records.',
    ],
    timeline: { duration: '2 Months', period: '1 May 2026 – 30 June 2026' },
    githubLink: 'https://github.com/anushka-j18/AI-EVALUATION-SYSTEM',
    liveLink: 'https://ai-evaluation-system-1mz4.vercel.app/',
    experienceLink: '#experience',
    VisualComponent: AiEvaluationVisual,
  },
  {
    id: '02',
    title: 'MYRAA',
    subtitle: 'Autonomous AI Teammate for Digital Payments & Resolution',
    filterCategories: ['AI / GenAI', 'Full Stack'],
    note: 'FINALIST • Paytm Build for India AI Hackathon 2026',
    metaTags: [
      'Team: PANTHERS',
      'Theme: Autonomous AI Teammates',
      '10 Indian Languages',
    ],
    description:
      'Multilingual voice-first AI teammate supporting 10 Indian languages via Gemini Live, engineered with dual-side payment verification, deterministic policy guardrails, and human-in-the-loop escalation.',
    problem:
      'Resolving digital payment disputes across regional languages is slow and vulnerable to forged screenshots or unchecked autonomous actions unless backed by dual-side verification and deterministic guardrails.',
    approach:
      'Built under Team PANTHERS using React 19, TypeScript, Node.js/Express, WebSockets, Gemini Live API, and Supabase Postgres—combining 10-language real-time voice/text memory, switch-versus-ledger checks, Playwright bank-portal automation, and code-enforced AUTO / APPROVAL / ESCALATE / BLOCKED tiers.',
    achievement: 'Finalist • Paytm Build for India AI Hackathon 2026',
    contribution:
      'Built core backend and frontend workflows as part of Team PANTHERS for Paytm Build for India Theme 3 — implementing Gemini Live multilingual interactions, dual-side switch/ledger verification, policy enforcement rules, and ops console sync.',
    tech: ['React 19', 'TypeScript', 'Node.js', 'Express', 'WebSockets', 'Gemini Live API', 'Supabase Postgres', 'Playwright'],
    highlights: [
      'Gemini Live Voice & 10-Language Support: Real-time voice and text assistance across 10 Indian languages (English, Hindi/Hinglish, Marathi, Gujarati, Tamil, Telugu, Bengali, Kannada, Malayalam, Punjabi) sharing unified memory.',
      'Dual-Side Payment Verification: Cross-checks sender payment switch records against merchant ledgers, treating uploaded screenshots strictly as unverified until backend confirmation.',
      'Deterministic Policy Guardrails & Escalation: Code-enforced decision tiers (AUTO / APPROVAL / ESCALATE / BLOCKED) preventing unauthorized refunds, paired with Playwright bank-portal automation and human copilot takeover.',
    ],
    extendedFeatures: [
      'Persistent complaint lifecycle tracking (MYR-YYYY-NNNNN) with duplicate prevention, searchable audit logs, and Gemini vision UTR extraction.',
      'Automated overdue monitoring with exponential backoff, first-click-wins supervisor approvals, and synchronized Supervisor Ops console.',
    ],
    challenges: [
      'Enforcing code-level guardrails so LLM tool calls cannot bypass supervisor approval tiers or initiate unauthorized refunds.',
      'Maintaining strict active-language lock and real-time WebSocket voice/chat synchronization across customer, merchant, and ops views.',
    ],
    timeline: { duration: 'Hackathon Finale', period: 'Paytm Build for India AI Hackathon 2026' },
    githubLink: 'https://github.com/anushka-j18/Paytm-Finale-Submission-Theme-3-',
    liveLink: 'https://paytm-finale-submission-theme-3.vercel.app',
    VisualComponent: MyraaPaytmVisual,
  },
  {
    id: '03',
    title: 'Nucleus',
    subtitle: 'GenAI Context Compression Engine',
    filterCategories: ['AI / GenAI'],
    note: 'InnovaHack Finalist',
    description:
      'High-performance context compression engine that optimizes LLM token efficiency and memory retention through two-stage intelligent semantic chunking.',
    problem:
      'Long multi-turn conversations and large inputs exceed tight LLM context limits, raising token overhead and risking the loss of critical earlier context.',
    approach:
      'Designed a two-stage semantic chunking and embedding retrieval pipeline served via async FastAPI endpoints and strict Pydantic schemas, expanding supported context windows from ~500 to 200,000 characters.',
    achievement: 'Finalist • InnovaHack Hackathon (Team Rudra)',
    contribution:
      'Team Lead for Team Rudra — engineered the two-stage semantic chunking and compression pipeline, modular FastAPI ingestion/auth endpoints, and comprehensive verification checks.',
    tech: ['Python', 'FastAPI', 'LLMs', 'Embeddings', 'Pydantic'],
    highlights: [
      'Scaled supported context capacity from ~500 to 200,000 characters while preserving critical semantic context.',
      'Engineered two-stage semantic chunking and embedding retrieval validated with strict Pydantic models.',
      'Selected as a Finalist in the InnovaHack hackathon among competitive nationwide submissions.',
    ],
    extendedFeatures: [
      'Intelligent conversation history management within tight LLM context windows.',
      'FastAPI-based async architecture designed for high-throughput batch compression.',
    ],
    challenges: [
      'Preserving semantic continuity while compressing long conversational histories.',
      'Balancing embedding lookups with ultra-low latency response requirements.',
    ],
    timeline: { duration: 'Hackathon', period: 'InnovaHack Finalist' },
    githubLink: 'https://github.com/anushka-j18/InnovaHack-Round-2---Nucleus',
    liveLink: 'https://nucleus-five-chi.vercel.app/',
    VisualComponent: NucleusVisual,
  },
  {
    id: '04',
    title: 'FactForge',
    subtitle: 'AI-Powered Fact Verification Platform',
    filterCategories: ['AI / GenAI', 'Full Stack'],
    note: 'Academic Capstone Project',
    metaTags: [
      'Category: Academic Capstone Project',
      'Duration: July 2026 – March 2027',
    ],
    description:
      'An AI-powered fact verification platform that researches claims across multiple sources, independently verifies information, and generates citation-backed reports with confidence scores.',
    problem:
      'Verifying factual claims across multiple conflicting sources and scanned documents manually takes substantial effort and often lacks transparent citation trails.',
    approach:
      'Architected a stateful multi-agent workflow integrating Next.js, FastAPI, PostgreSQL, Grok API, and OCR—orchestrating multi-source claim retrieval, cross-checking, audit logging, and calibrated confidence scoring.',
    achievement: 'Academic Capstone Project • VIT Bhopal (July 2026 – March 2027)',
    contribution:
      'Architected the multi-agent research and claim verification pipeline, designed state-based orchestration with confidence scoring, and integrated FastAPI + PostgreSQL outputs into Next.js.',
    tech: ['Next.js', 'React.js', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'Grok API', 'OCR'],
    highlights: [
      'Multi-agent research and information retrieval.',
      'Independent claim verification across multiple sources.',
      'Citation-backed report generation.',
      'Confidence scoring and orchestration using a state-based workflow.',
    ],
    extendedFeatures: [
      'Local LLM inference and OCR exploration for structured document verification.',
      'Centralized state-transition tracking and structured audit logging across verification runs.',
    ],
    challenges: [
      'Orchestrating concurrent agent tasks cleanly within a state-based workflow.',
      'Synthesizing conflicting evidentiary sources into calibrated, citation-backed confidence ratings.',
    ],
    timeline: { duration: 'Academic Capstone Project', period: 'July 2026 – March 2027' },
    githubLink: 'https://github.com/anushka-j18/FactForge-',
    liveLink: 'https://factforge-gules.vercel.app/',
    finalReportUrl: '/FactForge_Final_Report.pdf',
    VisualComponent: FactForgeVisual,
  },
  {
    id: '05',
    title: 'XURVA',
    subtitle: 'High-Performance E-Commerce Platform',
    filterCategories: ['Full Stack'],
    note: '1st Runner-Up (2nd Prize) • Linpack Hackathon',
    description:
      'Production-grade MERN shopping platform built with atomic inventory management, JWT user authentication, and secure Stripe payment processing.',
    problem:
      'Online storefronts must keep cart interactions immediate and responsive without sacrificing database inventory consistency during concurrent Stripe checkout sessions.',
    approach:
      'Implemented a React + TypeScript storefront connected to Node.js, Express, and MongoDB REST APIs, combining JWT HTTP-only cookie authentication, optimistic UI feedback, and webhook-verified Stripe Checkout order processing.',
    achievement: '1st Runner-Up (2nd Prize) • Linpack Intra-Club Hackathon',
    ModalVisualComponent: XurvaModalGallery,
    contribution:
      'Built the full-stack React + TypeScript storefront, Node.js/Express REST APIs, MongoDB product/order models, and Stripe Checkout payment integration.',
    tech: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Stripe API'],
    highlights: [
      'Complete end-to-end MERN architecture managing product catalog, inventory state, and order lifecycles.',
      'Integrated Stripe Checkout with secure webhook verification and atomic inventory updates.',
      'Awarded 1st Runner-Up (2nd Prize) at the Linpack Intra-Club Hackathon for architecture and responsive UX.',
    ],
    extendedFeatures: [
      'JWT authentication with secure HTTP-only cookies and role-based route guards.',
      'Optimistic UI state updates for immediate cart and checkout feedback.',
    ],
    challenges: [
      'Designing a scalable REST API architecture for concurrent order placement.',
      'Maintaining absolute database consistency during active checkout sessions.',
    ],
    timeline: { duration: '1 Month', period: 'Dec 2025 – Jan 2026' },
    githubLink: 'https://github.com/anushka-j18/XURVA',
    liveLink: 'https://v0-e-commerce-website-v0.vercel.app/',
    VisualComponent: EcommerceVisual,
  },
  {
    id: '06',
    title: 'Study Planner',
    subtitle: 'Smart Student Productivity Web App',
    filterCategories: ['Full Stack'],
    note: 'PromptX Hackathon Winner (75 Mins)',
    description:
      'Intuitive academic scheduling platform featuring interactive drag-and-drop weekly timetables, built-in Pomodoro timers, and automated grade calculations.',
    problem:
      'Students tracking recurring classes, assignment subtasks, focus sessions, and weighted course grades often juggle fragmented tools or manual spreadsheets.',
    approach:
      'Designed, engineered, and deployed a Next.js 14, TypeScript, Tailwind CSS, and Supabase productivity suite within 75 minutes at PromptX—combining a drag-and-drop timetable, 25-minute Pomodoro timer, assignment tracker, and grade calculator.',
    achievement: '1st Place Winner • PromptX Hackathon (CSI Chapter)',
    ModalVisualComponent: StudyPlannerModalGallery,
    contribution:
      'Solely designed, built, and deployed the full Next.js/TypeScript web application with drag-and-drop timetable scheduling, Pomodoro timer, and Supabase persistence within 75 minutes.',
    tech: ['Next.js 14', 'React 18', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    highlights: [
      'Designed, built, and deployed end-to-end within a strict 75-minute hackathon challenge.',
      'Interactive weekly timetable with drag-and-drop rescheduling and assignment tracking.',
      'Won 1st Place at the PromptX Hackathon organized by the CSI chapter.',
    ],
    extendedFeatures: [
      'Customizable reminder notifications and Pomodoro study timer sessions.',
      'Supabase PostgreSQL integration with real-time state synchronization.',
    ],
    challenges: [
      'Delivering a fully responsive, bug-free web application under high time pressure.',
      'Implementing fluid drag-and-drop timetable reordering without layout glitches.',
    ],
    timeline: { duration: '75 Mins', period: 'PromptX Hackathon Winner' },
    githubLink: 'https://github.com/anushka-j18/Studyplannerr',
    liveLink: 'https://v0-study-planner-website-57.vercel.app/',
    VisualComponent: StudyPlannerVisual,
  },
  {
    id: '07',
    title: 'Histori.Ai',
    subtitle: 'AI-Powered Heritage & Monument Discovery',
    filterCategories: ['AI / GenAI', 'Computer Vision'],
    note: 'Role: Frontend Developer • 92% Accuracy',
    description:
      'Heritage exploration platform combining YOLOv8 computer vision for instant monument recognition with interactive 3D visualizations and AI itinerary guides.',
    problem:
      'Traditional heritage visits rely on static signage rather than instant visual recognition, interactive 3D spatial exploration, and contextual itinerary guidance.',
    approach:
      'Integrated a custom YOLOv8 monument detection model (92% accuracy) with interactive React Three Fiber / Three.js 3D monument meshes, Google Maps routing, and OpenAI conversational assistance.',
    contribution:
      'Frontend Developer — engineered interactive Three.js / React Three Fiber 3D monument meshes, integrated Google Maps routing, and built the conversational AI itinerary interface.',
    tech: ['React.js', 'Three.js', 'Python', 'YOLOv8', 'Google Maps API', 'OpenAI API'],
    highlights: [
      'Engineered interactive 3D monument visualizations using React Three Fiber and Three.js.',
      'Integrated custom YOLOv8 model achieving 92% monument detection accuracy.',
      'Connected Google Maps routing with OpenAI conversational assistance for smart itineraries.',
    ],
    extendedFeatures: [
      'Optimized high-poly 3D mesh rendering for seamless mobile and desktop frame rates.',
      'Context-aware conversational bot delivering localized historical trivia on demand.',
    ],
    challenges: [
      'Rendering complex 3D monument meshes with minimal latency on mobile browsers.',
      'Ensuring high detection reliability across diverse outdoor lighting conditions.',
    ],
    timeline: { duration: '2 Months', period: 'Feb 2026 – Apr 2026' },
    VisualComponent: HistoriAiVisual,
  },
  {
    id: '08',
    title: 'OrthoScan',
    subtitle: 'AI-Based Orthopedic Image Analysis',
    filterCategories: ['AI / GenAI', 'Computer Vision'],
    note: 'Computer Vision & ONNX Optimization',
    description:
      'Radiological computer vision pipeline utilizing YOLOv7 and optimized ONNX runtime for rapid, high-precision orthopedic radiographic analysis.',
    problem:
      'Localized fracture detection models trained in heavyweight frameworks require optimization for predictable low-latency inference across CPU and GPU environments.',
    approach:
      'Built a Python + OpenCV image normalization and YOLOv7 detection pipeline, exporting weights to quantized ONNX Runtime models and benchmarking inference performance across scans.',
    contribution:
      'Developed the Python + YOLOv7 object detection pipeline, standardized medical scan normalization with OpenCV, and exported optimized ONNX models for inference benchmarking.',
    tech: ['Python', 'YOLOv7', 'ONNX Runtime', 'OpenCV'],
    highlights: [
      'YOLOv7 object detection pipeline trained for localized radiographic fracture detection.',
      'Optimized PyTorch model export to ONNX runtime for rapid, low-latency CPU/GPU inference.',
      'Standardized medical image pre-processing and contrast normalization pipeline.',
    ],
    extendedFeatures: [
      'Benchmarked inference speed across raw PyTorch vs. quantized ONNX models.',
      'Evaluated precision-recall curves on challenging radiographic joint scans.',
    ],
    challenges: [
      'Exporting PyTorch weights to quantized ONNX format for accelerated inference.',
      'Evaluating precision boundaries for orthopedic joint and fracture localization.',
    ],
    timeline: { duration: 'Computer Vision', period: 'Research MVP' },
    VisualComponent: OrthoScanVisual,
  },
  {
    id: '09',
    title: 'Badminton Score Counter',
    subtitle: 'Responsive Match-Tracking Web App',
    filterCategories: ['Full Stack'],
    note: 'Side Project • MatchMeter',
    description:
      'Clean, responsive scorekeeping application built for effortless match tracking, customizable points-to-win rules, and instant game resets.',
    problem:
      'Tracking courtside badminton sets, sudden-death tiebreakers, and custom point rules during live play requires an instant, touch-friendly interface.',
    approach:
      'Built a lightweight React and Tailwind CSS scorekeeper deployed on Vercel with client-side match state, set history summaries, and one-tap game resets.',
    contribution:
      'Designed and built the responsive React & Tailwind CSS match-tracking application with instant game state resets, rule customization, and Vercel deployment.',
    tech: ['React', 'Tailwind CSS', 'Vercel'],
    highlights: [
      'Touch-friendly interface optimized for rapid courtside mobile score entry.',
      'Customizable match rules including sudden death, points-to-win, and set histories.',
      'Zero-latency client-side state management with instant game resets.',
    ],
    extendedFeatures: [
      'Complete historical set record keeping and score summary view.',
      'Lightweight, responsive layout tested across mobile viewports.',
    ],
    challenges: [
      'Designing an intuitive and accessible UI for quick score recording under physical activity.',
      'Managing application state cleanly for match history and game resets.',
    ],
    timeline: { duration: '1 Day', period: 'Side Project' },
    liveLink: 'https://v0-badminton-score-counter.vercel.app/',
    VisualComponent: BadmintonVisual,
  },
];

const FinalReportAction = ({ url }) => {
  const [isAvailable, setIsAvailable] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(url, { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        if (active && res.ok && contentType.toLowerCase().includes('pdf')) {
          setIsAvailable(true);
        }
      })
      .catch(() => {
        if (active) setIsAvailable(false);
      });
    return () => {
      active = false;
    };
  }, [url]);

  if (!isAvailable) {
    return (
      <span className="text-[11px] font-mono tracking-wider uppercase text-deep-dark/50 border border-deep-dark/15 px-2.5 py-0.5 rounded bg-deep-dark/[0.02]">
        Final Report Coming Soon
      </span>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className="text-xs font-semibold tracking-widest uppercase border-b border-accent pb-0.5 text-accent hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      View Final Project Report ↗
    </a>
  );
};

const ProjectCard = React.memo(({
  project,
  index,
  isExpanded,
  onToggleDetails,
  onOpenModal,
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
      {/* Visual / Architecture Diagram with subtle 3D tilt, zoom, and EXPLORE PROJECT indicator */}
      <div className="w-full lg:w-1/2 [perspective:1100px]">
        <motion.div
          role="button"
          tabIndex={0}
          aria-label={`Explore ${project.title} project details`}
          onClick={() => onOpenModal(project)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenModal(project);
            }
          }}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
          whileHover={shouldReduceMotion ? undefined : { y: -4 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
          style={shouldReduceMotion ? undefined : { rotateX, rotateY }}
          className="group/visual w-full aspect-[4/3] bg-soft-gray relative overflow-hidden border border-deep-dark/15 hover:border-accent/60 hover:shadow-[0_24px_48px_-24px_rgba(17,17,17,0.28)] transition-[border-color,box-shadow] duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 will-change-transform"
        >
          <Visual />

          <div className="absolute top-4 left-4 text-xs font-semibold tracking-widest uppercase text-white/90 z-20 bg-deep-dark/80 group-hover/card:bg-accent transition-colors duration-300 px-2.5 py-1 rounded backdrop-blur-sm">
            Fig. {project.id}
          </div>

          <div
            aria-hidden="true"
            className="absolute bottom-3.5 right-3.5 z-20 pointer-events-none flex items-center gap-1.5 text-[10px] font-mono font-semibold tracking-widest uppercase px-3 py-1 rounded-sm border border-white/20 bg-deep-dark/85 text-off-white backdrop-blur-sm transition-all duration-300 opacity-90 lg:opacity-0 lg:translate-y-1.5 lg:group-hover/card:opacity-100 lg:group-hover/card:translate-y-0 lg:group-focus-within/card:opacity-100 lg:group-focus-within/card:translate-y-0 group-hover/card:border-accent group-hover/card:bg-accent"
          >
            <span>Explore Project</span>
            <span>&rarr;</span>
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

        <button
          type="button"
          onClick={() => onOpenModal(project)}
          className="text-left group/title cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm self-start"
        >
          <h3 className="text-3xl md:text-4xl font-serif mb-1 leading-tight group-hover/card:text-accent transition-colors duration-200">
            {project.title}
          </h3>
        </button>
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
          <div className="text-[10px] font-mono uppercase tracking-widest text-deep-dark/50 mb-2 font-semibold">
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
          <div className="text-[10px] font-mono uppercase tracking-widest text-deep-dark/50 mb-2 font-semibold">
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
                  <h5 className="text-[10px] font-mono uppercase tracking-widest text-deep-dark/50 mb-1.5 font-semibold">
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
                  <h5 className="text-[10px] font-mono uppercase tracking-widest text-deep-dark/50 mb-1.5 font-semibold">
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
              onClick={() => onOpenModal(project)}
              className="text-xs font-semibold tracking-widest uppercase border-b border-accent py-1.5 sm:py-0.5 text-accent hover:opacity-80 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>Explore Project</span>
              <span>→</span>
            </button>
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

const ProjectDetailModal = ({ project, onClose, onSelectProject, allProjects }) => {
  const shouldReduceMotion = useReducedMotion();
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const returnFocusRef = useRef(null);

  const currentIndex = project ? allProjects.findIndex((p) => p.id === project.id) : -1;
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null;

  useEffect(() => {
    if (!project) return undefined;

    if (!returnFocusRef.current && document.activeElement instanceof HTMLElement) {
      returnFocusRef.current = document.activeElement;
    }

    const focusFrame = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'ArrowLeft' && prevProject) {
        e.preventDefault();
        onSelectProject(prevProject);
        return;
      }
      if (e.key === 'ArrowRight' && nextProject) {
        e.preventDefault();
        onSelectProject(nextProject);
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.body.style.overflow = 'hidden';
    window.__lenis?.stop?.();
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(focusFrame);
      document.body.style.overflow = '';
      window.__lenis?.start?.();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, prevProject, nextProject, onClose, onSelectProject]);

  useEffect(() => {
    if (project && dialogRef.current) {
      dialogRef.current.scrollTop = 0;
    }
    if (!project && returnFocusRef.current) {
      returnFocusRef.current.focus();
      returnFocusRef.current = null;
    }
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-deep-dark/85 backdrop-blur-sm cursor-pointer"
          />

          {/* Editorial Feature Story Dialog */}
          <motion.div
            ref={dialogRef}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 16 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 bg-off-white text-deep-dark w-full max-w-5xl border border-deep-dark/20 shadow-2xl overflow-y-auto max-h-[92vh]"
          >
            {/* Sticky Magazine Navigation Header */}
            <div className="sticky top-0 z-30 bg-off-white/95 backdrop-blur-sm border-b border-deep-dark/15 px-5 sm:px-6 md:px-10 py-4 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onClose}
                className="text-xs font-mono uppercase tracking-widest text-deep-dark/70 hover:text-accent transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
              >
                ← Back to Projects
              </button>

              <div className="flex flex-wrap items-center gap-3 sm:gap-5">
                <span className="text-[11px] font-mono uppercase tracking-widest text-deep-dark/45 hidden sm:inline">
                  Feature {currentIndex + 1} of {allProjects.length} · No. {project.id}
                </span>

                <div className="flex items-center gap-2 border-r border-deep-dark/15 pr-3">
                  <button
                    type="button"
                    disabled={!prevProject}
                    onClick={() => prevProject && onSelectProject(prevProject)}
                    aria-label={prevProject ? `Previous project: ${prevProject.title}` : 'No previous project'}
                    className={`text-[11px] font-mono uppercase tracking-wider px-2 py-1 border rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      prevProject
                        ? 'border-deep-dark/15 text-deep-dark/80 hover:border-accent hover:text-accent cursor-pointer'
                        : 'border-deep-dark/10 text-deep-dark/25 cursor-not-allowed'
                    }`}
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    disabled={!nextProject}
                    onClick={() => nextProject && onSelectProject(nextProject)}
                    aria-label={nextProject ? `Next project: ${nextProject.title}` : 'No next project'}
                    className={`text-[11px] font-mono uppercase tracking-wider px-2 py-1 border rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      nextProject
                        ? 'border-deep-dark/15 text-deep-dark/80 hover:border-accent hover:text-accent cursor-pointer'
                        : 'border-deep-dark/10 text-deep-dark/25 cursor-not-allowed'
                    }`}
                  >
                    Next →
                  </button>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="text-xs font-mono uppercase tracking-widest text-deep-dark hover:bg-accent hover:text-off-white hover:border-accent transition-colors cursor-pointer px-2.5 py-1 border border-deep-dark/20 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Close ✕
                </button>
              </div>
            </div>

            {/* Case Study Story Body */}
            <AnimatePresence mode="wait">
              <motion.div
                key={project.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
                className="p-5 sm:p-6 md:p-10"
              >
                {/* Header Info */}
                <div className="mb-8">
                  <div className="flex flex-wrap items-center gap-2.5 mb-3">
                    {project.filterCategories?.map((cat) => (
                      <span
                        key={cat}
                        className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 bg-deep-dark text-off-white rounded-sm"
                      >
                        {cat}
                      </span>
                    ))}
                    {project.note && (
                      <span className="text-[11px] font-mono tracking-wider uppercase text-accent font-semibold px-2.5 py-0.5 bg-accent/10 rounded-sm border border-accent/30">
                        {project.note}
                      </span>
                    )}
                    {project.timeline && (
                      <span className="text-[11px] font-mono uppercase tracking-wider text-deep-dark/55">
                        {project.timeline.duration} · {project.timeline.period}
                      </span>
                    )}
                  </div>

                  <h3 id="project-modal-title" className="text-3xl md:text-5xl font-serif leading-tight mb-1.5">
                    {project.title}
                  </h3>
                  <p className="text-xs md:text-sm font-medium text-deep-dark/65 uppercase tracking-wider">
                    {project.subtitle}
                  </p>

                  {project.metaTags && (
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono text-deep-dark/70 mt-3">
                      {project.metaTags.map((tag, idx) => (
                        <React.Fragment key={tag}>
                          {idx > 0 && <span className="text-accent/50">•</span>}
                          <span>{tag}</span>
                        </React.Fragment>
                      ))}
                    </div>
                  )}
                </div>

                {/* Interactive Visual Showcase / Screenshot Gallery */}
                <div className="mb-10">
                  {project.ModalVisualComponent ? (
                    <project.ModalVisualComponent key={project.id} />
                  ) : (
                    <div className="group/visual w-full aspect-[16/9] max-h-[400px] border border-deep-dark/15 overflow-hidden relative bg-soft-gray rounded-sm">
                      <project.VisualComponent />
                    </div>
                  )}
                </div>

                {/* Editorial Story Columns */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-10">
                  {/* Main Narrative Column */}
                  <div className="lg:col-span-7 space-y-7">
                    <div>
                      <h4 className="text-[10px] font-mono uppercase tracking-widest text-accent mb-2 font-semibold">
                        01 / Project Overview
                      </h4>
                      <p className="font-serif text-base md:text-lg text-deep-dark/85 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {project.problem && (
                      <div className="border-t border-deep-dark/10 pt-5">
                        <h4 className="text-[10px] font-mono uppercase tracking-widest text-deep-dark/55 mb-2 font-semibold">
                          02 / Problem Being Addressed
                        </h4>
                        <p className="font-serif text-sm md:text-base text-deep-dark/80 leading-relaxed">
                          {project.problem}
                        </p>
                      </div>
                    )}

                    {project.approach && (
                      <div className="border-t border-deep-dark/10 pt-5">
                        <h4 className="text-[10px] font-mono uppercase tracking-widest text-deep-dark/55 mb-2 font-semibold">
                          03 / Approach & Implementation
                        </h4>
                        <p className="font-serif text-sm md:text-base text-deep-dark/80 leading-relaxed">
                          {project.approach}
                        </p>
                      </div>
                    )}

                    <div className="border-t border-deep-dark/10 pt-5">
                      <h4 className="text-[10px] font-mono uppercase tracking-widest text-deep-dark/55 mb-3 font-semibold">
                        04 / Key Features & Technical Highlights
                      </h4>
                      <ul className="space-y-2.5 text-sm font-serif text-deep-dark/85">
                        {project.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2.5 leading-snug">
                            <span className="text-accent font-bold text-xs mt-0.5 shrink-0">✦</span>
                            <span>{h}</span>
                          </li>
                        ))}
                        {project.extendedFeatures?.map((f, i) => (
                          <li key={`ext-${i}`} className="flex items-start gap-2.5 leading-snug text-deep-dark/75">
                            <span className="text-accent/60 font-bold text-xs mt-0.5 shrink-0">✦</span>
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Sidebar Context Column */}
                  <div className="lg:col-span-5 space-y-6">
                    {project.achievement && (
                      <div className="border border-accent/35 bg-accent/[0.04] p-4 rounded-sm">
                        <h4 className="text-[10px] font-mono uppercase tracking-widest text-accent mb-1.5 font-semibold">
                          Achievement & Recognition
                        </h4>
                        <p className="font-serif text-sm md:text-base font-medium text-deep-dark">
                          {project.achievement}
                        </p>
                      </div>
                    )}

                    {project.contribution && (
                      <div className="border-l-2 border-accent pl-4 bg-deep-dark/[0.02] py-3 pr-4">
                        <h4 className="text-[10px] font-mono uppercase tracking-widest text-accent mb-2 font-semibold">
                          My Individual Contribution
                        </h4>
                        <p className="font-serif text-sm text-deep-dark/85 leading-relaxed">
                          {project.contribution}
                        </p>
                      </div>
                    )}

                    <div>
                      <h4 className="text-[10px] font-mono uppercase tracking-widest text-deep-dark/55 mb-2.5 font-semibold">
                        Technologies Used
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="text-xs font-mono bg-deep-dark/5 text-deep-dark/85 px-2.5 py-1 rounded border border-deep-dark/10"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {project.challenges && (
                      <div className="border-t border-deep-dark/10 pt-5">
                        <h4 className="text-[10px] font-mono uppercase tracking-widest text-deep-dark/55 mb-2 font-semibold">
                          Engineering Challenges
                        </h4>
                        <ul className="list-disc list-outside ml-4 text-sm font-serif text-deep-dark/80 space-y-1.5">
                          {project.challenges.map((c, i) => (
                            <li key={i}>{c}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                {/* External Links & Bottom Sequential Switcher */}
                <div className="border-t border-deep-dark/15 pt-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-5">
                    {project.finalReportUrl && <FinalReportAction url={project.finalReportUrl} />}
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold tracking-widest uppercase border-b border-deep-dark pb-0.5 hover:text-accent hover:border-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        View GitHub ↗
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
                          document.body.style.overflow = '';
                          window.__lenis?.start?.();
                          onClose();
                          const targetId = project.experienceLink.replace(/^#/, '');
                          setTimeout(() => scrollToSection(targetId), 40);
                        }}
                        className="text-xs font-semibold tracking-widest uppercase border-b border-accent pb-0.5 text-accent hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        Experience Section →
                      </a>
                    )}
                  </div>

                  <div className="flex items-center gap-4 text-xs font-mono uppercase tracking-wider">
                    {prevProject && (
                      <button
                        type="button"
                        onClick={() => onSelectProject(prevProject)}
                        className="text-deep-dark/70 hover:text-accent transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        ← Previous Project
                      </button>
                    )}
                    {nextProject && (
                      <button
                        type="button"
                        onClick={() => onSelectProject(nextProject)}
                        className="text-deep-dark/70 hover:text-accent transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        Next Project →
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const ENGINEERING_FILTER_STORAGE_KEY = 'portfolio_projects_filter';

const getInitialFilter = () => {
  try {
    const saved = window.sessionStorage?.getItem(ENGINEERING_FILTER_STORAGE_KEY);
    if (saved && FILTER_CATEGORIES.includes(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts
  }
  return 'All Projects';
};

const EngineeringStories = () => {
  const [selectedFilter, setSelectedFilter] = useState(getInitialFilter);
  const [expandedProjects, setExpandedProjects] = useState({});
  const [activeModalProject, setActiveModalProject] = useState(null);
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

  const closeModal = useCallback(() => setActiveModalProject(null), []);

  const categoryCounts = useMemo(
    () =>
      FILTER_CATEGORIES.reduce((acc, cat) => {
        acc[cat] =
          cat === 'All Projects'
            ? projects.length
            : projects.filter((p) => p.filterCategories.includes(cat)).length;
        return acc;
      }, {}),
    []
  );

  const filteredProjects = useMemo(() => {
    if (selectedFilter === 'All Projects') return projects;
    return projects.filter((project) => project.filterCategories.includes(selectedFilter));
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
              Show All Projects ({projects.length})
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
                onOpenModal={setActiveModalProject}
                shouldReduceMotion={shouldReduceMotion}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Return to Filter Bar Navigation */}
        <div className="mt-16 pt-8 border-t border-deep-dark/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono uppercase tracking-widest text-deep-dark/60">
          <span>
            Showing {filteredProjects.length} of {projects.length} projects ({selectedFilter})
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

      {/* Full Case Study Modal */}
      <ProjectDetailModal
        project={activeModalProject}
        onClose={closeModal}
        onSelectProject={setActiveModalProject}
        allProjects={filteredProjects}
      />
    </section>
  );
};

export default EngineeringStories;
