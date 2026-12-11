import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { scrollToSection } from '../utils/scroll';

const navItems = [
  { label: 'Cover', id: 'hero' },
  { label: 'About', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Toolkit', id: 'toolkit' },
  { label: 'Experience', id: 'experience' },
  { label: 'Achievements', id: 'achievements' },
  { label: 'Education', id: 'education' },
  { label: 'Beyond Code', id: 'beyond' },
  { label: 'Contact', id: 'contact' },
];

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });
  const progressScaleX = shouldReduceMotion ? scrollYProgress : smoothProgress;

  useEffect(() => {
    let ticking = false;

    const updateActiveSection = () => {
      setIsScrolled(window.scrollY > 50);

      if (window.scrollY < 40) {
        setActiveSection('hero');
        ticking = false;
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        setActiveSection(navItems[navItems.length - 1].id);
        ticking = false;
        return;
      }

      let current = navItems[0].id;
      for (const item of navItems) {
        const element = document.getElementById(item.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 180) {
            current = item.id;
          }
        }
      }
      setActiveSection(current);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateActiveSection);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateActiveSection();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsMenuOpen(false);
    };

    window.addEventListener('resize', handleResize);

    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
      window.__lenis?.stop?.();
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
      window.__lenis?.start?.();
    }

    return () => {
      document.body.style.overflow = '';
      window.__lenis?.start?.();
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [isMenuOpen]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setActiveSection(id);
    if (window.history?.replaceState) {
      window.history.replaceState(null, '', `#${id}`);
    }
    if (isMenuOpen) {
      setIsMenuOpen(false);
      window.__lenis?.start?.();
      setTimeout(() => scrollToSection(id), 60);
    } else {
      scrollToSection(id);
    }
  };

  return (
    <>
      <motion.nav
        aria-label="Primary navigation"
        initial={shouldReduceMotion ? false : { y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          isMenuOpen
            ? 'bg-deep-dark text-off-white border-b border-off-white/10'
            : isScrolled
              ? 'bg-off-white/90 backdrop-blur-md border-b border-deep-dark/10 text-deep-dark'
              : 'bg-transparent text-deep-dark'
        }`}
      >
        <div className="max-w-[1500px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, 'hero')}
            aria-label="Return to homepage top"
            className="text-xl font-serif font-semibold tracking-wide hover:text-accent active:scale-[0.98] transition-all duration-200 z-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm"
          >
            ANUSHKA<span className="text-accent">.</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex gap-6 xl:gap-8 text-xs font-semibold tracking-widest uppercase">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-2 transition-colors duration-300 hover:text-accent active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm ${
                    isActive ? 'text-accent' : 'text-deep-dark'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[1px] bg-accent"
                      initial={false}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 320, damping: 32 }
                      }
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            className={`lg:hidden text-sm font-semibold tracking-widest uppercase z-50 px-2 py-1 transition-colors active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm ${
              isMenuOpen ? 'text-off-white hover:text-accent' : 'text-deep-dark hover:text-accent'
            }`}
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? 'CLOSE' : 'MENU'}
          </button>
        </div>

        {/* Subtle Editorial Scroll Progress Indicator */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progressScaleX }}
          className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-accent origin-left pointer-events-none"
        />
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: '-100%' }}
            transition={
              shouldReduceMotion
                ? { duration: 0.15 }
                : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
            }
            className="fixed inset-0 z-40 bg-deep-dark text-off-white flex flex-col items-center justify-center pt-20 overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col items-center gap-6 text-2xl font-serif">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`transition-colors duration-200 hover:text-accent active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-deep-dark rounded-sm px-2 py-0.5 ${
                      isActive ? 'text-accent border-b border-accent pb-0.5' : 'text-off-white/75'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
