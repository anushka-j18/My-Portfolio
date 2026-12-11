export const projects = [
  {
    id: "ai-evaluation-system",
    issue: "01",
    title: "AI-Powered Answer Sheet Evaluation System",
    eyebrow: "FEATURE / AI / FULL STACK DEVELOPMENT",
    subhead: "Full-stack AI platform automating handwritten answer-sheet evaluation using OCR and LLMs with teacher verification.",
    byline: "By Anushka | Internship at VolitionSphere IT Services LLP (1/05/2026 – 30/06/2026)",
    duration: "1/05/2026 – 30/06/2026",
    company: "VolitionSphere IT Services LLP",
    role: "Intern",
    heroImage: "/project-hero-1.png",
    problem: "Educational institutions spend hundreds of hours manually evaluating handwritten answer sheets, causing fatigue and inconsistent grading.",
    approach: "Combined OCR extraction with LLM API scoring rubrics into a role-based teacher review portal, built end-to-end as an independent internship project.",
    techStack: "Next.js, React.js, Python, FastAPI, MongoDB, OCR, LLM APIs",
    outcome: "Validated across 100 test papers, establishing a fast, human-in-the-loop evaluation workflow with custom score overrides.",
    pullQuote: "\"A consistent, human-in-the-loop digital evaluation workflow that balances AI speed with educator oversight.\"",
    features: [
      "Solo full-stack development with end-to-end frontend, API, and MongoDB ownership.",
      "Automated OCR extraction pipeline and rubric-driven LLM scoring across 100 papers.",
      "Role-based teacher dashboard with manual verification, score overrides, and batch export."
    ],
    github: "https://github.com/anushka-j18/AI-EVALUATION-SYSTEM",
    liveLink: "https://ai-evaluation-system-1mz4.vercel.app/"
  },
  {
    id: "nucleus-compression",
    issue: "02",
    title: "Nucleus – GenAI Context Compression Engine",
    eyebrow: "FEATURE / GENERATIVE AI / BACKEND ENGINEERING",
    subhead: "High-performance context compression engine optimizing LLM token efficiency through two-stage intelligent semantic chunking.",
    byline: "By Anushka | InnovaHack Finalist",
    heroImage: "/project-hero-2.png",
    problem: "LLM context windows saturate rapidly during extended conversational sessions, leading to high token costs and memory degradation.",
    approach: "Engineered a two-stage semantic chunking and embedding retrieval pipeline with FastAPI and Pydantic validation to compress multi-turn dialogue.",
    techStack: "Python, FastAPI, LLMs, Embeddings, Pydantic",
    outcome: "Expanded supported context capacity from ~500 to 200,000 characters while preserving critical semantic context. Selected as InnovaHack Finalist.",
    pullQuote: "\"Optimizing context capacity from 500 to 200,000 characters through two-stage intelligent chunking.\"",
    achievement: "Selected for the InnovaHack final round",
    features: [
      "Scaled supported context capacity from ~500 to 200,000 characters without memory degradation.",
      "Two-stage semantic chunking and embedding retrieval validated with strict Pydantic models.",
      "Selected as a Finalist in the InnovaHack hackathon among nationwide submissions."
    ],
    github: "https://github.com/anushka-j18/InnovaHack-Round-2---Nucleus",
    liveLink: "https://nucleus-five-chi.vercel.app/"
  },
  {
    id: "factforge",
    issue: "03",
    title: "FactForge – AI-Powered Fact Verification System",
    eyebrow: "FEATURE / MULTI-AGENT AI / FULL STACK",
    subhead: "Autonomous multi-agent platform coordinating specialized AI agents to cross-examine digital claims and synthesize evidence.",
    byline: "By Anushka | Multi-Agent Architecture",
    heroImage: "/project-hero-3.png",
    problem: "Manual fact-checking of digital content requires labor-intensive source cross-referencing and is prone to subjective human bias.",
    approach: "Architected a multi-agent system coordinating Retrieval Agents, Verification Agents, and Synthesis Modules with centralized state management.",
    techStack: "Next.js, React.js, Tailwind CSS, Python, FastAPI, PostgreSQL, Grok API, OCR",
    outcome: "Created a coordinated multi-agent workflow featuring calibrated confidence scoring, structured logging, and transition tracking.",
    pullQuote: "\"Coordinated AI agents systematically cross-examining sources to deliver transparent confidence scoring.\"",
    features: [
      "Multi-agent architecture coordinating dedicated Retrieval, Verification, and Synthesis agents.",
      "Automated evidence cross-referencing generating calibrated, objective confidence ratings.",
      "Centralized orchestration state machine with transition tracking and structured audit logging."
    ]
  },
  {
    id: "full-stack-ecommerce",
    issue: "04",
    title: "Full-Stack E-Commerce Platform (XURVA)",
    eyebrow: "FEATURE / FULL STACK DEVELOPMENT",
    subhead: "Production-grade MERN shopping platform built with atomic inventory management, user authentication, and Stripe payments.",
    byline: "By Anushka | 1st Runner-Up Linpack Hackathon",
    heroImage: "/xurva-storefront.jpg",
    problem: "Modern e-commerce requires handling atomic inventory adjustments, authenticated user profiles, secure transactions, and snappy responsiveness.",
    approach: "Developed a full-stack MERN application integrating RESTful backend APIs, Stripe payment gateway, MongoDB persistence, and an intuitive UI.",
    techStack: "React.js, TypeScript, Node.js, Express.js, MongoDB, Stripe API",
    outcome: "Awarded 1st Runner-Up (2nd Prize) at Linpack Hackathon for robust architecture, secure transactions, and responsive design.",
    pullQuote: "\"A complete end-to-end shopping experience handling product discovery, carts, and secure payment processing.\"",
    achievement: "1st Runner-Up – Linpack Hackathon",
    features: [
      "Complete end-to-end MERN architecture managing product catalog, inventory state, and orders.",
      "Integrated Stripe Checkout with secure webhook verification and atomic inventory updates.",
      "Awarded 1st Runner-Up (2nd Prize) at the Linpack Intra-Club Hackathon for architecture and responsive UX."
    ],
    github: "https://github.com/anushka-j18/XURVA",
    liveLink: "https://v0-e-commerce-website-v0.vercel.app/"
  },
  {
    id: "smart-study-planner",
    issue: "05",
    title: "Smart Study Planner",
    eyebrow: "FEATURE / FULL STACK / PRODUCTIVITY",
    subhead: "Intuitive academic scheduling platform featuring interactive drag-and-drop weekly timetables and built-in Pomodoro timers.",
    byline: "By Anushka | PromptX Hackathon Winner (75 Mins)",
    heroImage: "/studyplanner-dashboard.png",
    problem: "PromptX Hackathon Challenge: Design and deliver a fully functional project under a strict 75-minute limit to solve student schedule organization.",
    approach: "Built a modern study planner utilizing Next.js 14, Tailwind CSS, and Shadcn/ui backed by Supabase PostgreSQL.",
    techStack: "Next.js 14, React 18, TypeScript, Tailwind CSS, Supabase",
    outcome: "PromptX Hackathon Winner: Delivered a fully responsive, functional web app within the 75-minute hackathon deadline.",
    pullQuote: "\"PromptX Hackathon Winner: A fully functional productivity app built and deployed in 75 minutes.\"",
    achievement: "PromptX Hackathon Winner",
    features: [
      "Designed, built, and deployed end-to-end within a strict 75-minute hackathon challenge.",
      "Interactive weekly timetable with drag-and-drop rescheduling and assignment tracking.",
      "Won 1st Place at the PromptX Hackathon organized by the CSI chapter."
    ],
    github: "https://github.com/anushka-j18/Studyplannerr",
    liveLink: "https://v0-study-planner-website-57.vercel.app/"
  },
  {
    id: "histori-ai",
    issue: "06",
    title: "Histori.Ai – Heritage & Monument Discovery",
    eyebrow: "FEATURE / COMPUTER VISION / TRAVEL TECH",
    subhead: "Heritage exploration platform combining YOLOv8 computer vision with interactive 3D visualizations and AI itinerary guides.",
    byline: "By Anushka | Role: Frontend Developer",
    heroImage: "/project-hero-2.png",
    problem: "Historical tourism often lacks engaging, real-time contextual information and intuitive visual representations of monuments on-site.",
    approach: "Collaborated as Frontend Developer combining YOLOv8 monument recognition, interactive Google Maps routing, Three.js 3D visualizations, and OpenAI assistance.",
    techStack: "Python, YOLOv8, React.js, Three.js, React Three Fiber, Google Maps API, OpenAI API",
    outcome: "Delivered interactive 3D visualizations, conversational AI itinerary guidance, and 92% reported monument recognition accuracy.",
    pullQuote: "\"Bringing heritage to life through computer vision recognition and interactive 3D monument visualization.\"",
    role: "Frontend Developer",
    features: [
      "Engineered interactive 3D monument visualizations using React Three Fiber and Three.js.",
      "Integrated custom YOLOv8 model achieving 92% monument detection accuracy.",
      "Connected Google Maps routing with OpenAI conversational assistance for smart itineraries."
    ]
  },
  {
    id: "orthoscan",
    issue: "07",
    title: "OrthoScan – AI-Based Orthopedic Image Analysis",
    eyebrow: "FEATURE / COMPUTER VISION / MACHINE LEARNING",
    subhead: "Radiological computer vision pipeline utilizing YOLOv7 and optimized ONNX runtime for rapid, high-precision radiographic analysis.",
    byline: "By Anushka | Computer Vision & ONNX",
    heroImage: "/project-hero-3.png",
    problem: "Medical image analysis requires high precision detection, rapid inference, and portable model runtimes suitable for clinical exploration.",
    approach: "Constructed a YOLOv7-based computer vision pipeline optimized with ONNX runtime for rapid inference and diagnostic analysis.",
    techStack: "YOLOv7, ONNX, Python, OpenCV",
    outcome: "Demonstrated efficient object detection inference pipeline on orthopedic radiographic data with optimized model export.",
    pullQuote: "\"Optimized ONNX inference pipelines applied to orthopedic computer vision analysis.\"",
    features: [
      "YOLOv7 object detection pipeline trained for localized radiographic fracture detection.",
      "Optimized PyTorch model export to ONNX runtime for rapid, low-latency CPU/GPU inference.",
      "Standardized medical image pre-processing and contrast normalization pipeline."
    ]
  },
  {
    id: "badminton-score-counter",
    issue: "08",
    title: "Badminton Score Counter (MatchMeter)",
    eyebrow: "FEATURE / WEB APP",
    subhead: "Clean, responsive scorekeeping application built for effortless match tracking, customizable points-to-win rules, and instant game resets.",
    byline: "By Anushka | Side Project",
    heroImage: "/project-hero-5.png",
    problem: "Players needed a lightweight, intuitive way to record scores, reset games, and adjust settings like points-to-win during casual and practice matches.",
    approach: "Designed a simple and responsive web app featuring intuitive touch controls, customizable rules, and match history viewing.",
    techStack: "React, Tailwind CSS, Vercel",
    outcome: "Created a highly accessible and intuitive tool that makes match tracking effortless.",
    pullQuote: "\"A lightweight, intuitive tool that makes match tracking effortless for both casual and practice matches.\"",
    features: [
      "Touch-friendly interface optimized for rapid courtside mobile score entry.",
      "Customizable match rules including sudden death, points-to-win, and set histories.",
      "Zero-latency client-side state management with instant game resets."
    ],
    liveLink: "https://v0-badminton-score-counter.vercel.app/"
  }
];
