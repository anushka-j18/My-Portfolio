import React from 'react';

const ChristmasOrnaments = () => {
  return (
    <div aria-hidden="true" className="pointer-events-none select-none">
      {/* Subtle Hanging Burgundy & Gold Ornament tucked cleanly at upper-right margin */}
      <div className="fixed top-6 right-2 sm:right-3 xl:right-5 z-[45] hidden md:flex items-start gap-2.5">
        <div className="xmas-ornament-sway flex flex-col items-center opacity-85">
          <span className="w-[1px] h-8 bg-[#C89B3C]/65 block" />
          <svg width="22" height="28" viewBox="0 0 24 30" fill="none">
            <rect x="9.5" y="1" width="5" height="3.5" rx="0.8" fill="#C89B3C" />
            <circle cx="12" cy="16" r="10.5" fill="#7A1F2B" stroke="#C89B3C" strokeWidth="1" />
            <path
              d="M5 14 Q 12 19, 19 14"
              stroke="#F5B832"
              strokeWidth="0.9"
              strokeOpacity="0.8"
              fill="none"
            />
            <circle cx="9" cy="12" r="1.6" fill="#FAFAFA" fillOpacity="0.35" />
          </svg>
        </div>

        <div
          className="xmas-ornament-sway flex flex-col items-center opacity-75"
          style={{ animationDelay: '1.1s' }}
        >
          <span className="w-[1px] h-5 bg-[#C89B3C]/55 block" />
          <svg width="14" height="18" viewBox="0 0 20 20" fill="none">
            <path
              d="M10 1 L12.2 7.5 L19 10 L12.2 12.5 L10 19 L7.8 12.5 L1 10 L7.8 7.5 Z"
              fill="#F5B832"
              stroke="#7A1F2B"
              strokeWidth="0.7"
            />
          </svg>
        </div>
      </div>

      {/* Subtle Minimal Winter Stars tucked cleanly at bottom-left margin above footer label */}
      <div className="fixed bottom-16 left-6 z-[35] hidden xl:flex items-center gap-2 opacity-50">
        <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
          <path
            d="M10 1 L12 8 L19 10 L12 12 L10 19 L8 12 L1 10 L8 8 Z"
            fill="#7A1F2B"
          />
        </svg>
        <svg width="10" height="10" viewBox="0 0 20 20" fill="none">
          <path
            d="M10 1 L12 8 L19 10 L12 12 L10 19 L8 12 L1 10 L8 8 Z"
            fill="#C89B3C"
          />
        </svg>
      </div>
    </div>
  );
};

export default ChristmasOrnaments;
