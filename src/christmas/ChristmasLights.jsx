import React from 'react';

const BULB_COLORS = [
  '#D93848', // Festive Ruby
  '#2E9E5B', // Pine Green
  '#F5B832', // Warm Gold
  '#4EA8DE', // Winter Ice Blue
];

const BULB_COUNT = 26;

const ChristmasLights = () => {
  const bulbs = Array.from({ length: BULB_COUNT }, (_, idx) => {
    const xPct = (idx + 0.5) * (100 / BULB_COUNT);
    const waveOffset = Math.sin((idx / BULB_COUNT) * Math.PI * 6) * 4;
    const topY = 8 + waveOffset;
    const color = BULB_COLORS[idx % BULB_COLORS.length];
    const delay = `${(idx % 4) * 0.45}s`;
    const isAlt = idx % 2 === 1;

    return { idx, xPct, topY, color, delay, isAlt };
  });

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-7 z-[55] pointer-events-none select-none overflow-hidden"
    >
      {/* Subtle Horizontal Garland Cord */}
      <svg
        viewBox="0 0 1200 18"
        preserveAspectRatio="none"
        className="w-full h-4 block opacity-75"
      >
        <path
          d="M0 3 Q 100 15, 200 4 T 400 4 T 600 4 T 800 4 T 1000 4 T 1200 4"
          fill="none"
          stroke="#2A3A2E"
          strokeWidth="1.6"
        />
      </svg>

      {/* Glowing Colored Bulbs */}
      {bulbs.map(({ idx, xPct, topY, color, delay, isAlt }) => (
        <div
          key={idx}
          style={{
            left: `${xPct}%`,
            top: `${topY}px`,
            color,
            animationDelay: delay,
          }}
          className={`absolute -translate-x-1/2 flex flex-col items-center ${
            isAlt ? 'xmas-bulb-alt' : 'xmas-bulb'
          } ${idx % 2 === 1 ? 'hidden sm:flex' : 'flex'}`}
        >
          <span className="w-[4px] h-[3px] bg-[#2c2c2c] rounded-t-[1px] block" />
          <span
            style={{ backgroundColor: color }}
            className="w-[7px] h-[10px] sm:w-[8px] sm:h-[11px] rounded-b-full rounded-t-[3px] block shadow-sm"
          />
        </div>
      ))}
    </div>
  );
};

export default ChristmasLights;
