import React, { useState, useEffect } from 'react';

const FinalReportAction = ({ url }) => {
  const [isAvailable, setIsAvailable] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(url, { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        if (active && res.ok && contentType.toLowerCase().includes('pdf')) {
          setIsAvailable(true);
        }
      })
      .catch(() => {
        if (active) setIsAvailable(false);
      });
    return () => {
      active = false;
    };
  }, [url]);

  if (!isAvailable) {
    return (
      <span className="text-[11px] font-mono tracking-wider uppercase text-deep-dark/55 border border-deep-dark/15 px-2.5 py-0.5 rounded bg-deep-dark/[0.02]">
        Final Report Coming Soon
      </span>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className="text-xs font-semibold tracking-widest uppercase border-b border-accent pb-0.5 text-accent hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      View Final Project Report ↗
    </a>
  );
};

export default FinalReportAction;
