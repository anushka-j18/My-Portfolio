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
} from '../components/sections/ProjectVisuals';

export const FILTER_CATEGORIES = [
  'All Projects',
  'AI / GenAI',
  'Full Stack',
  'Computer Vision',
];

export const portfolioProjects = [
  {
    id: '01',
    slug: 'ai-evaluation-system',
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
    experienceLink: '/#experience',
    VisualComponent: AiEvaluationVisual,
  },
  {
    id: '02',
    slug: 'myraa',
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
    slug: 'nucleus',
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
    slug: 'factforge',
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
    slug: 'xurva',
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
    slug: 'study-planner',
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
    slug: 'histori-ai',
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
    slug: 'orthoscan',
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
    slug: 'badminton-score-counter',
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
