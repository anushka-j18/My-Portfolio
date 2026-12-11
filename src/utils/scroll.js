/**
 * Returns true if the user prefers reduced motion in OS/browser settings.
 */
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Smoothly scrolls to a section element by ID, delegating to Lenis when active
 * and automatically falling back to instant scroll under reduced motion.
 */
export const scrollToSection = (id, { offset = 0 } = {}) => {
  if (typeof window === 'undefined') return;
  const target = document.getElementById(id);
  if (!target) return;

  const reduced = prefersReducedMotion();
  const lenis = window.__lenis;

  if (lenis && !reduced) {
    lenis.scrollTo(target, {
      offset,
      duration: 1.05,
    });
    return;
  }

  const top = target.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({
    top,
    behavior: reduced ? 'auto' : 'smooth',
  });
};
