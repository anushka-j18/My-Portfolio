import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const SnowfallCanvas = () => {
  const canvasRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || shouldReduceMotion) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animationId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const getFlakeCount = (w) => (w < 640 ? 32 : w < 1024 ? 46 : 62);

    const createFlake = (randomY = false) => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -10,
      radius: 1.4 + Math.random() * 2.8,
      speedY: 22 + Math.random() * 38,
      driftPhase: Math.random() * Math.PI * 2,
      driftSpeed: 0.4 + Math.random() * 0.9,
      driftAmp: 12 + Math.random() * 18,
      alpha: 0.45 + Math.random() * 0.4,
    });

    let flakes = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getFlakeCount(width);
      if (flakes.length < targetCount) {
        while (flakes.length < targetCount) flakes.push(createFlake(true));
      } else if (flakes.length > targetCount) {
        flakes = flakes.slice(0, targetCount);
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < flakes.length; i += 1) {
          const f = flakes[i];
          f.y += f.speedY * dt;
          f.driftPhase += f.driftSpeed * dt;
          const drawX = f.x + Math.sin(f.driftPhase) * f.driftAmp;

          if (f.y > height + 10) {
            flakes[i] = createFlake(false);
            continue;
          }

          // Dual-tone frosted flake: soft ice halo + bright white center so crisp on both light & dark sections
          ctx.beginPath();
          ctx.arc(drawX, f.y, f.radius + 0.7, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(147, 197, 253, ${f.alpha * 0.45})`;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(drawX, f.y, f.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
          ctx.fill();
        }
      }

      animationId = requestAnimationFrame(tick);
    };

    animationId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resize);
      if (animationId !== null) cancelAnimationFrame(animationId);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[35] pointer-events-none select-none"
    />
  );
};

export default SnowfallCanvas;
