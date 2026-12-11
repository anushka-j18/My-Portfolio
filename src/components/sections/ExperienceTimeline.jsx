import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { scrollToSection } from '../../utils/scroll';

const DocumentModal = ({ modalData, onClose }) => {
  useEffect(() => {
    if (!modalData) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.__lenis?.stop?.();
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.__lenis?.start?.();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modalData, onClose]);

  return (
    <AnimatePresence>
      {modalData && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="doc-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-deep-dark/80 backdrop-blur-sm cursor-pointer"
          />

          {/* Modal Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 15 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 bg-off-white text-deep-dark w-full max-w-2xl border border-deep-dark/20 p-5 md:p-7 shadow-2xl overflow-y-auto max-h-[92vh] flex flex-col"
          >
            {/* Header */}
            <div className="flex justify-between items-center border-b border-deep-dark/10 pb-3 mb-4 gap-3">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-deep-dark/50 block">
                  {modalData.org}
                </span>
                <span id="doc-modal-title" className="text-base font-serif font-semibold text-deep-dark">
                  {modalData.title}
                </span>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <a
                  href={modalData.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold tracking-widest uppercase border-b border-accent pb-0.5 text-accent hover:opacity-75 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Open PDF ↗
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close document preview"
                  className="text-xs font-mono uppercase tracking-widest text-deep-dark/60 hover:text-accent transition-colors cursor-pointer ml-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Close ✕
                </button>
              </div>
            </div>

            {/* Image Preview */}
            <div className="bg-white border border-deep-dark/15 p-2 shadow-inner rounded-sm overflow-hidden flex items-center justify-center">
              <img
                src={modalData.imageUrl}
                alt={modalData.imageAlt}
                className="w-full h-auto object-contain max-h-[72vh] shadow-sm"
              />
            </div>

            {/* Footer Credentials */}
            <div className="mt-3 pt-3 border-t border-deep-dark/10 flex flex-wrap items-center justify-between text-[11px] font-mono text-deep-dark/60 gap-2">
              <span>{modalData.footerLeft}</span>
              <span>{modalData.footerRight}</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const EXPERIENCES = [
  {
    id: 'volitionsphere',
    role: 'Intern',
    duration: '1 May 2026 – 30 June 2026',
    organization: 'VOLITIONSPHERE IT SERVICES LLP • FULL-STACK AI EVALUATION PLATFORM',
    badge: 'Solo Project • End-to-End Ownership',
    summary:
      'Independently designed, developed, and tested a full-stack AI-assisted answer-sheet evaluation platform with complete solo ownership across frontend, backend APIs, and database architecture.',
    bullets: [
      {
        label: 'Full-Stack Development',
        text: 'Solely built the application end-to-end using Next.js, React.js, and FastAPI, delivering role-based teacher evaluation workflows.'
      },
      {
        label: 'MongoDB Database Design',
        text: 'Architected MongoDB collections and data schemas for teachers, students, and evaluation records alongside RESTful APIs.'
      },
      {
        label: 'AI & OCR Integration',
        text: 'Integrated OCR extraction pipelines with LLM APIs to convert unstructured handwritten answer sheets into structured scores and rubric feedback.'
      },
      {
        label: 'Feature Development & Testing',
        text: 'Built manual score verification and review workflows, and conducted end-to-end testing across 100 test papers to validate accuracy.'
      }
    ],
    footerLabel: 'TECH STACK:',
    footerValue: 'Python · FastAPI · Next.js · React.js · MongoDB · OCR · LLM APIs',
    projectSectionLink: '#projects',
    docButtonLabel: 'View Certificate',
    document: {
      org: 'VolitionSphere IT Services LLP',
      title: 'Official Internship Certificate',
      pdfUrl: '/volitionsphere-internship-certificate.pdf',
      imageUrl: '/volitionsphere-internship-certificate.png',
      imageAlt: 'VolitionSphere IT Services LLP Internship Certificate - Ms. Anushka Joshi',
      footerLeft: 'Ms. Anushka Joshi (23BCE10733) • VIT Bhopal',
      footerRight: 'Date of Issue: 30 June 2026',
    },
  },
  {
    id: 'nss',
    role: 'Press Lead',
    duration: '2024 – 2025',
    organization: 'NATIONAL SERVICE SCHEME (NSS) • COMMUNITY LEADERSHIP',
    summary:
      'Led official media documentation and press reporting for university community outreach programs and environmental initiatives.',
    bullets: [
      {
        text: 'Prepared and published 5+ official press reports covering university initiatives and community service programs.'
      },
      {
        text: 'Organized media documentation and volunteer coordination for a state-level government-supported tree plantation drive.'
      },
      {
        text: 'Collaborated with multidisciplinary teams to document and coordinate campus social impact events.'
      }
    ],
  },
  {
    id: 'linpack',
    role: 'Linpack Club – Event Management',
    duration: 'September 2024 – March 2025',
    organization: 'TECHNICAL CLUB MANAGEMENT & EVENT LEADERSHIP',
    summary:
      'Served as Core Member of the Event Management Team, anchoring flagship multi-day events and coordinating logistics and on-ground execution.',
    bullets: [
      {
        label: 'Two-Day Event Anchoring (Dec 2024)',
        text: 'Served as stage anchor and host for the entire two-day flagship club event, directing stage proceedings and driving audience engagement.'
      },
      {
        label: 'Event Planning & Execution (Feb 2026)',
        text: 'Handled task planning, operational timelines, and on-ground activity coordination for a major technical club event.'
      },
      {
        label: 'Team Coordination & Logistics',
        text: 'Managed cross-functional communication, scheduling, and real-time troubleshooting to ensure smooth execution.'
      }
    ],
    skills: [
      'Event Planning & Management',
      'Public Speaking & Anchoring',
      'Leadership & Coordination',
      'Task Management',
      'Event Execution',
      'Team Coordination',
      'Problem Solving'
    ],
    footerLabel: 'APPOINTMENT:',
    footerValue: 'Core Member (Event Management Team) · Academic Year 2024–25',
    docButtonLabel: 'View Appointment Letter',
    document: {
      org: 'Linpack Club • VIT Bhopal',
      title: 'Official Appointment Letter',
      pdfUrl: '/linpack-appointment-letter.pdf',
      imageUrl: '/linpack-appointment-letter.jpg',
      imageAlt: 'Linpack Club Appointment Letter - Core Member Event Management Team - Anushka Joshi',
      footerLeft: 'Anushka Joshi (23BCE10733) • Core Member',
      footerRight: 'Issued: 10th Sep 2024 • Academic Year 2024–25',
    },
  },
  {
    id: 'hackathons',
    role: 'Hackathon Participant & Builder',
    duration: '2023 – 2026',
    organization: 'RAPID PROTOTYPING & SYSTEM ARCHITECTURE',
    summary:
      'Designed, built, and pitched working software MVPs across national and university hackathons under tight time constraints.',
    bullets: [
      {
        label: 'Paytm Build for India AI Hackathon 2026 – Finalist',
        text: 'Built MYRAA (Team PANTHERS), a voice-first autonomous AI teammate supporting 10 Indian languages and deterministic payment guardrails.'
      },
      {
        label: 'PromptX Hackathon Winner',
        text: 'Designed, built, and deployed the Smart Study Planner MVP in under 75 minutes.'
      },
      {
        label: '1st Runner-Up (2nd Prize) at Linpack Hackathon',
        text: 'Developed XURVA, a full-stack MERN e-commerce platform with Stripe Checkout integration.'
      },
      {
        label: 'InnovaHack Finalist',
        text: 'Led Team Rudra building Nucleus, a GenAI context compression engine scaling usable context to 200,000 characters.'
      }
    ],
    projectSectionLink: '#projects',
  },
];

const ExperienceTimeline = () => {
  const [expandedIds, setExpandedIds] = useState({ volitionsphere: true });
  const [activeDocument, setActiveDocument] = useState(null);

  const toggleEntry = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const closeModal = useCallback(() => setActiveDocument(null), []);

  const handleAnchorScroll = (e, hash) => {
    e.preventDefault();
    scrollToSection(hash.slice(1));
  };

  return (
    <section id="experience" className="w-full bg-off-white text-deep-dark py-32 px-6 md:px-12">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Section Header */}
        <div className="mb-24 text-center">
          <span className="text-accent text-sm font-semibold tracking-widest-lg uppercase mb-4 block">Section 05</span>
          <h2 className="text-5xl md:text-7xl font-serif">PROFESSIONAL<br/>EXPERIENCE</h2>
        </div>

        {/* Unified Editorial Magazine Timeline */}
        <div className="relative border-l border-deep-dark/20 ml-4 md:ml-12">
          {EXPERIENCES.map((exp, idx) => {
            const isExpanded = !!expandedIds[exp.id];
            const isLast = idx === EXPERIENCES.length - 1;

            return (
              <article
                key={exp.id}
                className={`${isLast ? 'mb-4' : 'mb-16'} pl-8 md:pl-14 pr-4 md:pr-6 py-5 relative group/exp rounded-sm border border-transparent hover:border-deep-dark/10 hover:bg-deep-dark/[0.015] transition-colors duration-300`}
              >
                {/* Timeline Marker */}
                <div
                  className={`absolute w-3 h-3 rounded-full -left-[6.5px] top-7 transition-transform duration-300 ${
                    isExpanded
                      ? 'bg-accent scale-110'
                      : 'bg-accent/70 group-hover/exp:bg-accent group-hover/exp:scale-125'
                  }`}
                />

                {/* Clickable Summary Header */}
                <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 md:gap-8 mb-3">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => toggleEntry(exp.id)}
                    className="text-left group/btn cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                  >
                    <h3 className="text-3xl md:text-4xl font-serif text-deep-dark group-hover/btn:text-accent transition-colors duration-200 inline-flex items-baseline gap-3">
                      <span>{exp.role}</span>
                    </h3>
                  </button>

                  <span className="text-sm font-semibold tracking-widest uppercase text-accent shrink-0">
                    {exp.duration}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-4">
                  <h4 className="text-sm md:text-base font-medium text-deep-dark/60 uppercase tracking-widest">
                    {exp.organization}
                  </h4>
                  {exp.badge && (
                    <span className="text-xs font-mono tracking-wider uppercase text-accent font-semibold">
                      [ {exp.badge} ]
                    </span>
                  )}
                </div>

                <p className="font-serif text-lg leading-relaxed text-deep-dark/80 mb-5 max-w-4xl">
                  {exp.summary}
                </p>

                {/* Smooth Expandable Details */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <ul className="space-y-3 font-serif text-lg text-deep-dark/85 mb-6 max-w-4xl pt-1">
                        {exp.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5">
                            <span className="text-accent font-bold text-xs mt-1.5 shrink-0">✦</span>
                            <span>
                              {bullet.label && (
                                <strong className="font-semibold text-deep-dark">{bullet.label}: </strong>
                              )}
                              {bullet.text}
                            </span>
                          </li>
                        ))}
                      </ul>

                      {exp.skills && (
                        <div className="mb-6">
                          <div className="text-[10px] font-mono uppercase tracking-widest text-deep-dark/50 mb-2 font-semibold">
                            Demonstrated Skills
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {exp.skills.map((skill) => (
                              <span
                                key={skill}
                                className="text-xs font-mono bg-deep-dark/5 text-deep-dark/80 px-2.5 py-1 rounded border border-deep-dark/10"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Action & Metadata Bar */}
                <div className="pt-4 border-t border-deep-dark/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => toggleEntry(exp.id)}
                      className="text-xs font-semibold tracking-widest uppercase border-b border-deep-dark/40 pb-0.5 text-deep-dark/80 hover:text-accent hover:border-accent transition-colors flex items-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span>{isExpanded ? 'Hide Details' : 'View Responsibilities & Details'}</span>
                      <span>{isExpanded ? '▴' : '▾'}</span>
                    </button>

                    {exp.footerValue && (
                      <div className="text-xs font-mono uppercase tracking-wider text-deep-dark/60 hidden md:block">
                        <span className="font-semibold text-deep-dark/40 mr-2">{exp.footerLabel}</span>
                        <span>{exp.footerValue}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-5">
                    {exp.projectSectionLink && (
                      <a
                        href={exp.projectSectionLink}
                        onClick={(e) => handleAnchorScroll(e, exp.projectSectionLink)}
                        className="text-xs font-semibold tracking-widest uppercase border-b border-deep-dark/40 pb-0.5 text-deep-dark/70 hover:text-accent hover:border-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        View Projects →
                      </a>
                    )}

                    {exp.document && (
                      <button
                        type="button"
                        onClick={() => setActiveDocument(exp.document)}
                        className="text-xs font-semibold tracking-widest uppercase border-b border-accent pb-0.5 text-accent hover:opacity-75 transition-opacity flex items-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <span>{exp.docButtonLabel}</span>
                        <span>→</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Shared Document Lightbox Modal */}
      <DocumentModal modalData={activeDocument} onClose={closeModal} />
    </section>
  );
};

export default ExperienceTimeline;
