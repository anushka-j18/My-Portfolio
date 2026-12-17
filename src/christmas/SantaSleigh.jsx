import React, { useState, useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';

const SantaSleigh = () => {
  const [flightKey, setFlightKey] = useState(0);
  const [isFlying, setIsFlying] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return undefined;

    let flightEndTimer = null;
    let intervalTimer = null;

    const launchFlight = () => {
      if (document.hidden) return;
      setFlightKey((k) => k + 1);
      setIsFlying(true);
      clearTimeout(flightEndTimer);
      flightEndTimer = setTimeout(() => setIsFlying(false), 14200);
    };

    const initialTimer = setTimeout(launchFlight, 3500);
    intervalTimer = setInterval(launchFlight, 30000);

    return () => {
      clearTimeout(initialTimer);
      clearTimeout(flightEndTimer);
      clearInterval(intervalTimer);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion || !isFlying) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-[56px] sm:top-[62px] left-0 right-0 z-[36] pointer-events-none select-none overflow-hidden h-16"
    >
      <div
        key={flightKey}
        className="xmas-sleigh-flight inline-flex items-center will-change-transform"
      >
        {/* Minimal Transparent Editorial Sleigh & Reindeer SVG */}
        <svg
          width="190"
          height="54"
          viewBox="0 0 190 54"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-32 sm:w-40 h-auto opacity-70 drop-shadow-[0_2px_6px_rgba(0,0,0,0.18)]"
        >
          {/* Trailing Starlight */}
          <circle cx="8" cy="34" r="1.4" fill="#F5B832" fillOpacity="0.85" />
          <circle cx="18" cy="28" r="1" fill="#F5B832" fillOpacity="0.6" />
          <circle cx="24" cy="38" r="1.2" fill="#93C5FD" fillOpacity="0.7" />

          {/* Sleigh Base & Runners */}
          <path
            d="M32 42 C46 42, 62 42, 74 37 M36 42 L40 34 M62 40 L64 34"
            stroke="#C89B3C"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Sleigh Body */}
          <path
            d="M34 34 C34 25, 42 23, 47 26 L62 28 C67 28, 71 24, 72 20 C73 28, 70 35, 62 35 L39 35 C36 35, 34 34, 34 34 Z"
            fill="#7A1F2B"
            stroke="#F5B832"
            strokeWidth="0.9"
          />
          {/* Gift Sack */}
          <circle cx="44" cy="23" r="4.5" fill="#2E6F40" />
          {/* Santa Silhouette */}
          <circle cx="55" cy="20" r="3.4" fill="#7A1F2B" />
          <path d="M52 17 L55 12 L59 17 Z" fill="#D93848" />
          <circle cx="55" cy="11.5" r="1.2" fill="#FAFAFA" />
          <path d="M50 28 C51 23, 59 23, 60 28 Z" fill="#D93848" />

          {/* Reins */}
          <path
            d="M66 25 Q 92 27, 118 23 Q 140 21, 158 19"
            stroke="#C89B3C"
            strokeWidth="0.9"
            strokeDasharray="2 1"
          />

          {/* Rear Reindeer */}
          <g transform="translate(105, 14)">
            <ellipse cx="14" cy="12" rx="8" ry="4" fill="#5C4033" />
            <path d="M20 10 L25 4 L29 5" stroke="#5C4033" strokeWidth="3" strokeLinecap="round" />
            <path d="M24 4 L22 -1 M24 1 L26 -1 M25 4 L28 0" stroke="#C89B3C" strokeWidth="1" strokeLinecap="round" />
            <path d="M8 14 L4 22 M12 15 L11 23 M18 14 L22 21 M20 14 L25 19" stroke="#5C4033" strokeWidth="1.6" strokeLinecap="round" />
          </g>

          {/* Lead Reindeer */}
          <g transform="translate(148, 10)">
            <ellipse cx="14" cy="12" rx="8.5" ry="4.2" fill="#6F4E37" />
            <path d="M20 10 L26 4 L30 5" stroke="#6F4E37" strokeWidth="3" strokeLinecap="round" />
            <path d="M24 4 L22 -2 M24 1 L27 -1 M25 4 L29 0" stroke="#C89B3C" strokeWidth="1" strokeLinecap="round" />
            <path d="M8 14 L3 21 M12 15 L10 23 M18 14 L23 21 M20 14 L26 18" stroke="#6F4E37" strokeWidth="1.6" strokeLinecap="round" />
            {/* Lead Nose Glow */}
            <circle cx="31" cy="5.2" r="1.7" fill="#D93848" />
          </g>
        </svg>
      </div>
    </div>
  );
};

export default SantaSleigh;
