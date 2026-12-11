import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { scrollToSection } from '../../utils/scroll';

const achievements = [
  {
    id: 1,
    title: 'PromptX Winner',
    recognition: 'Winner',
    category: 'Competition',
    year: '2025',
    detail:
      '1st Place Winner at PromptX Hackathon (CSI chapter, VIT Bhopal). Designed, built, and deployed the Smart Study Planner MVP in 75 minutes.',
    extendedNote:
      'Built an end-to-end Next.js, TypeScript, Tailwind CSS, and Supabase study management platform under a strict 75-minute hackathon sprint.',
    date: 'March 2025',
    actionLabel: 'View Project Section',
    actionTarget: '#projects',
  },
  {
    id: 2,
    title: 'Paytm Build for India AI',
    recognition: 'Finalist',
    category: 'National Hackathon',
    year: '2026',
    detail:
      'Selected as Finalist at Paytm Build for India AI Hackathon 2026 (Theme: Autonomous AI Teammates, Team PANTHERS) with MYRAA.',
    extendedNote:
      'Built MYRAA — a voice-first multilingual AI teammate supporting 10 Indian languages via Gemini Live, dual-side payment verification, and deterministic policy guardrails.',
    date: 'Nov – Dec 2026',
    actionLabel: 'View Project Section',
    actionTarget: '#projects',
  },
  {
    id: 3,
    title: 'InnovaHack Finalist',
    recognition: 'Finalist',
    category: 'GenAI Systems',
    year: '2024',
    detail:
      'Selected as Finalist at InnovaHack leading Team Rudra. Engineered Nucleus, a GenAI context compression engine scaling usable context to 200k characters.',
    extendedNote:
      'Developed two-stage semantic chunking, embedding compression, and modular FastAPI REST endpoints validated across automated verification checks.',
    date: '2024',
    actionLabel: 'View Project Section',
    actionTarget: '#projects',
  },
  {
    id: 4,
    title: 'Linpack Hackathon',
    recognition: '1st Runner-Up',
    category: '2nd Prize',
    year: '2026',
    detail:
      '1st Runner-Up (2nd Prize) at Linpack Intra-Club Hackathon. Architected XURVA, a full-stack MERN e-commerce platform with Stripe Checkout.',
    extendedNote:
      'Implemented React & TypeScript product storefront, Node.js/Express REST APIs, MongoDB persistence, and multi-currency Stripe integration.',
    date: 'Dec 2025 – Jan 2026',
    actionLabel: 'View Project Section',
    actionTarget: '#projects',
  },
  {
    id: 5,
    title: 'Flipkart GRiD 6.0',
    recognition: 'Round 2 Qualifier',
    category: 'National Competition',
    year: '2024',
    detail:
      'Qualified and advanced to Round 2 in Flipkart GRiD 6.0 national-level engineering competition.',
    extendedNote:
      'Cleared Round 1 screening and progressed to Round 2 tackling applied software development and ML prediction problem statements.',
    date: '2024',
  },
  {
    id: 6,
    title: 'VolitionSphere Internship',
    recognition: 'Solo Developer',
    category: 'Industry Experience',
    year: '2026',
    detail:
      'Independently developed and tested an AI-assisted handwritten evaluation platform across 100 test papers at VolitionSphere IT Services LLP.',
    extendedNote:
      'Owned Next.js/React frontend, FastAPI REST endpoints, MongoDB data design, OCR/LLM scoring pipelines, and full testing cycle.',
    date: 'May – Jun 2026',
    actionLabel: 'View Experience & Certificate',
    actionTarget: '#experience',
  },
  {
    id: 7,
    title: 'Linpack Club Leadership',
    recognition: 'Event Lead',
    category: 'Club Leadership',
    year: '2024 – 2025',
    detail:
      'Core Member (Event Management Team). Anchored a flagship two-day technical club event and coordinated execution logistics.',
    extendedNote:
      'Managed stage proceedings across two days in Dec 2024 and coordinated operational execution for the Feb 2026 technical club event.',
    date: 'Sep 2024 – Mar 2025',
    actionLabel: 'View Experience & Letter',
    actionTarget: '#experience',
  },
  {
    id: 8,
    title: 'NSS Press Lead',
    recognition: 'Leadership',
    category: 'Community Service',
    year: '2024 – 2025',
    detail:
      'Published 5+ official press reports for university and community outreach, coordinating media and state-level tree plantation drives.',
    extendedNote:
      'Collaborated with multidisciplinary student teams to document and report social impact initiatives across VIT Bhopal.',
    date: '2024 – 2025',
    actionLabel: 'View Experience Section',
    actionTarget: '#experience',
  },
];

const AchievementCard = ({ item, isSelected, onClick }) => {
  const handleTargetClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (item.actionTarget?.startsWith('#')) {
      scrollToSection(item.actionTarget.slice(1));
    }
  };

  return (
    <div
      className="relative w-full aspect-square cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-deep-dark"
      style={{ perspective: '1000px' }}
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-expanded={isSelected}
      aria-label={`${item.title} (${item.recognition}) — toggle details`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <motion.div
        className="w-full h-full relative"
        style={{ transformStyle: 'preserve-3d' }}
        initial={false}
        animate={{ rotateY: isSelected ? 180 : 0 }}
        transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
        whileHover={{ scale: isSelected ? 1 : 1.02, y: isSelected ? 0 : -4 }}
      >
        {/* Front Side */}
        <div
          className={`absolute inset-0 border p-7 flex flex-col justify-between bg-deep-dark transition-all duration-300 ${
            isSelected
              ? 'border-accent'
              : 'border-off-white/20 group-hover:border-accent/70 group-hover:shadow-[0_0_20px_rgba(122,31,43,0.18)]'
          }`}
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="text-[11px] font-mono font-semibold tracking-widest uppercase text-off-white/50 group-hover:text-off-white/80 transition-colors">
                {item.category}
              </span>
              <span className="text-[10px] font-mono font-semibold tracking-wider uppercase text-accent px-2 py-0.5 bg-accent/10 border border-accent/30 rounded">
                {item.recognition}
              </span>
            </div>
            <h3 className="text-2xl font-serif leading-snug text-off-white group-hover:text-accent/90 transition-colors">
              {item.title}
            </h3>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-off-white/10">
            <span className="text-[10px] font-mono uppercase tracking-widest text-off-white/40 group-hover:text-accent transition-colors">
              Details →
            </span>
            <span className="text-accent font-serif italic text-lg">{item.year}</span>
          </div>
        </div>

        {/* Back Side */}
        <div
          className="absolute inset-0 border border-accent/30 p-7 flex flex-col justify-between bg-off-white text-deep-dark"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[10px] font-mono font-semibold tracking-widest uppercase text-accent">
                {item.recognition}
              </span>
              <span className="text-[10px] font-mono text-deep-dark/50">{item.date}</span>
            </div>
            <h3 className="text-xl font-serif text-deep-dark mb-2">{item.title}</h3>
            <div className="w-8 h-[1px] bg-accent/40 mb-3" />
            <p className="text-xs sm:text-sm font-serif leading-relaxed text-deep-dark/85">
              {item.detail}
            </p>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-deep-dark/10">
            {item.actionTarget ? (
              <a
                href={item.actionTarget}
                onClick={handleTargetClick}
                className="text-[11px] font-semibold tracking-widest uppercase border-b border-accent pb-0.5 text-accent hover:opacity-75 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {item.actionLabel} →
              </a>
            ) : (
              <span className="text-[10px] font-mono uppercase tracking-wider text-deep-dark/50">
                {item.category}
              </span>
            )}
            <span className="text-[10px] font-mono uppercase tracking-wider text-deep-dark/45">
              Flip ↺
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Achievements = () => {
  const [selectedId, setSelectedId] = useState(null);

  const selectedItem = achievements.find((a) => a.id === selectedId) || null;

  const handleCardClick = (id) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="achievements" className="w-full bg-deep-dark text-off-white py-32 px-6 md:px-12 border-t border-off-white/10">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Section Header */}
        <div className="mb-20 flex flex-col md:flex-row justify-between items-end border-b border-off-white/20 pb-8 gap-4">
          <div>
            <span className="text-accent text-sm font-semibold tracking-widest-lg uppercase mb-4 block">Section 06</span>
            <h2 className="text-5xl md:text-7xl font-serif">ACHIEVEMENTS</h2>
          </div>
          <p className="text-sm uppercase tracking-widest font-semibold text-off-white/40 max-w-xs text-right hidden md:block">
            Select any card to view recognition & context.
          </p>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((item) => (
            <AchievementCard
              key={item.id}
              item={item}
              isSelected={selectedId === item.id}
              onClick={() => handleCardClick(item.id)}
            />
          ))}
        </div>

        {/* Compact Detail Panel for Selected Achievement */}
        <AnimatePresence>
          {selectedItem && (
            <motion.div
              key={selectedItem.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 border border-accent/35 bg-off-white/[0.03] p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            >
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-accent font-semibold px-2.5 py-0.5 bg-accent/10 border border-accent/30 rounded">
                    {selectedItem.recognition}
                  </span>
                  <span className="text-xs font-mono uppercase tracking-wider text-off-white/50">
                    {selectedItem.category} · {selectedItem.date}
                  </span>
                </div>
                <h3 className="text-2xl font-serif text-off-white mb-2">
                  {selectedItem.title}
                </h3>
                <p className="text-base font-serif text-off-white/80 leading-relaxed">
                  {selectedItem.extendedNote}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                {selectedItem.actionTarget && (
                  <a
                    href={selectedItem.actionTarget}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(selectedItem.actionTarget.slice(1));
                    }}
                    className="text-xs font-semibold tracking-widest uppercase border-b border-accent pb-0.5 text-accent hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {selectedItem.actionLabel} →
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="text-xs font-mono uppercase tracking-widest text-off-white/60 hover:text-accent transition-colors cursor-pointer border border-off-white/15 px-3 py-1.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Close ✕
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default Achievements;
