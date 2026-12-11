import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import { prefersReducedMotion, scrollToSection } from './utils/scroll';

function App() {
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis = null;
    let rafId = null;

    const initLenis = () => {
      if (mediaQuery.matches) return;
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
      });
      window.__lenis = lenis;

      const raf = (time) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    };

    const destroyLenis = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
      if (window.__lenis) {
        delete window.__lenis;
      }
    };

    const handleMotionChange = () => {
      destroyLenis();
      initLenis();
    };

    const handleHashLinkClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const id = hash.slice(1);
      if (!document.getElementById(id)) return;
      e.preventDefault();
      scrollToSection(id);
      if (window.history?.replaceState) {
        window.history.replaceState(null, '', hash);
      }
    };

    initLenis();
    mediaQuery.addEventListener('change', handleMotionChange);
    document.addEventListener('click', handleHashLinkClick);

    if (window.location.hash && !prefersReducedMotion()) {
      const initialId = window.location.hash.slice(1);
      setTimeout(() => scrollToSection(initialId), 80);
    }

    return () => {
      mediaQuery.removeEventListener('change', handleMotionChange);
      document.removeEventListener('click', handleHashLinkClick);
      destroyLenis();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen selection:bg-accent/20 selection:text-accent flex flex-col bg-off-white text-deep-dark">
        <Navigation />
        <main className="flex-grow">
          <Home />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
