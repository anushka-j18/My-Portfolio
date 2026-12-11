import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { scrollToSection } from '../../utils/scroll';

const interests = [
  {
    label: 'Mystery Novels',
    note: 'Deconstructing intricate plots, layered clues, and logical puzzles away from the screen.',
  },
  {
    label: 'Debating',
    note: 'Structured argumentation, active listening, and articulating clear viewpoints under time limits.',
  },
  {
    label: 'Leadership',
    note: 'Taking ownership across team builds, NSS Press Lead duties, and Linpack Club event management.',
    section: { id: 'experience', label: 'View Leadership Roles' },
  },
  {
    label: 'Dancing',
    note: 'Creative expression, rhythm, and focus that balance analytical engineering work.',
  },
  {
    label: 'Photography',
    note: 'Noticing everyday light, framing, and candid moments on campus and during travel.',
  },
  {
    label: 'Travelling',
    note: 'Stepping into unfamiliar places to gain fresh perspective and curiosity.',
  },
  {
    label: 'Hackathons',
    note: 'Rapid problem-solving and collaborating with teams under deadline pressure at PromptX, Paytm Build for India, InnovaHack, and Linpack.',
    section: { id: 'achievements', label: 'View Hackathon Recognition' },
  },
  {
    label: 'NSS',
    note: 'Served as Press Lead in the National Service Scheme (2023–2025), coordinating social outreach and public communication.',
    section: { id: 'experience', label: 'View NSS Experience' },
  },
];

const BeyondCode = () => {
  const [selectedInterest, setSelectedInterest] = useState(null);
  const [hoveredInterest, setHoveredInterest] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  const activeInterest = hoveredInterest || selectedInterest;

  const handleToggleInterest = (item) => {
    setSelectedInterest((prev) => (prev?.label === item.label ? null : item));
  };

  return (
    <section id="beyond" className="w-full bg-off-white text-deep-dark py-32 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="mb-24 flex flex-col md:flex-row justify-between items-end border-b border-deep-dark/20 pb-8">
          <div>
            <span className="text-accent text-sm font-semibold tracking-widest-lg uppercase mb-4 block">
              Section 09
            </span>
            <h2 className="text-5xl md:text-7xl font-serif">
              BEYOND
              <br />
              CODE
            </h2>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-stretch">
          {/* Interests Grid & Compact Detail Note */}
          <div className="lg:w-1/2 flex flex-col justify-between">
            <div className="grid grid-cols-2 gap-4">
              {interests.map((interest) => {
                const isSelected = selectedInterest?.label === interest.label;
                const isActive = activeInterest?.label === interest.label;

                return (
                  <button
                    key={interest.label}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleToggleInterest(interest)}
                    onMouseEnter={() => setHoveredInterest(interest)}
                    onMouseLeave={() => setHoveredInterest(null)}
                    className={`border p-6 flex items-center justify-center text-center transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-off-white ${
                      isSelected
                        ? 'bg-deep-dark text-off-white border-accent'
                        : isActive
                        ? 'bg-deep-dark text-off-white border-deep-dark'
                        : 'border-deep-dark/10 text-deep-dark hover:bg-deep-dark hover:text-off-white hover:border-deep-dark'
                    }`}
                  >
                    <span className="font-serif text-xl md:text-2xl">{interest.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Reserved Reflection Bar (Zero Layout Shift) */}
            <div className="mt-6 pt-5 border-t border-deep-dark/15 min-h-[88px] flex items-center">
              <AnimatePresence mode="wait">
                {activeInterest ? (
                  <motion.div
                    key={activeInterest.label}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
                    className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-widest text-accent font-semibold block mb-1">
                        {activeInterest.label}
                      </span>
                      <p className="text-sm text-deep-dark/80 font-light leading-relaxed">
                        {activeInterest.note}
                      </p>
                    </div>
                    {activeInterest.section && (
                      <button
                        type="button"
                        onClick={() => scrollToSection(activeInterest.section.id)}
                        className="shrink-0 self-start sm:self-center text-[11px] font-mono uppercase tracking-widest text-deep-dark hover:text-accent border-b border-deep-dark/30 hover:border-accent pb-0.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        {activeInterest.section.label} &rarr;
                      </button>
                    )}
                  </motion.div>
                ) : (
                  <motion.p
                    key="placeholder"
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.15 }}
                    className="text-xs font-mono uppercase tracking-widest text-deep-dark/45"
                  >
                    Select or hover an interest above for a brief note.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Personal Philosophy */}
          <div className="lg:w-1/2 bg-deep-dark text-off-white p-12 flex flex-col justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>

            <div className="relative z-10">
              <h3 className="text-sm font-semibold tracking-widest uppercase text-off-white/40 mb-12">
                Personal Philosophy
              </h3>

              <div className="space-y-6 font-serif text-4xl md:text-5xl lg:text-6xl leading-tight">
                <p>Stay curious.</p>
                <p className="italic text-accent">Build thoughtfully.</p>
                <p>Never stop learning.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeyondCode;
