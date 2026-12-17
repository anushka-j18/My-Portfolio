import React, { useState, useRef, useEffect, useCallback } from 'react';

// Gentle celesta/music-box arrangement of "Jingle Bells" (public domain melody)
// Synthesized via Web Audio API cleanly on user opt-in click (never autoplays).
const MELODY_NOTES = [
  [659.25, 0.34], [659.25, 0.34], [659.25, 0.68],
  [659.25, 0.34], [659.25, 0.34], [659.25, 0.68],
  [659.25, 0.34], [783.99, 0.34], [523.25, 0.48], [587.33, 0.22], [659.25, 0.96],
  [698.46, 0.34], [698.46, 0.34], [698.46, 0.48], [698.46, 0.22],
  [698.46, 0.34], [659.25, 0.34], [659.25, 0.34], [659.25, 0.34],
  [659.25, 0.34], [587.33, 0.34], [587.33, 0.34], [659.25, 0.34],
  [587.33, 0.68], [783.99, 0.68],
];

const ChristmasAudioToggle = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const timerRef = useRef(null);
  const stepRef = useRef(0);
  const playingRef = useRef(false);

  const stopPlayback = useCallback(() => {
    playingRef.current = false;
    setIsPlaying(false);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
      audioCtxRef.current.suspend().catch(() => {});
    }
  }, []);

  const scheduleNextNote = useCallback(() => {
    if (!playingRef.current || !audioCtxRef.current) return;

    const ctx = audioCtxRef.current;
    const [freq, duration] = MELODY_NOTES[stepRef.current % MELODY_NOTES.length];
    stepRef.current += 1;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const subOsc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    subOsc.type = 'triangle';
    subOsc.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(duration * 0.9, 0.25));

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.18, now);

    osc.connect(gain);
    subOsc.connect(subGain);
    subGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    subOsc.start(now);
    osc.stop(now + duration + 0.08);
    subOsc.stop(now + duration + 0.08);

    timerRef.current = setTimeout(scheduleNextNote, duration * 1000);
  }, []);

  const toggleMusic = async () => {
    if (isPlaying) {
      stopPlayback();
      return;
    }

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current.state === 'suspended') {
        await audioCtxRef.current.resume();
      }

      stepRef.current = 0;
      playingRef.current = true;
      setIsPlaying(true);
      scheduleNextNote();
    } catch {
      stopPlayback();
    }
  };

  useEffect(() => {
    return () => {
      playingRef.current = false;
      if (timerRef.current) clearTimeout(timerRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return (
    <button
      type="button"
      onClick={toggleMusic}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? 'Mute Christmas music' : 'Play festive music box tune'}
      className={`fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-[45] px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-widest rounded-sm border shadow-md backdrop-blur-sm transition-all duration-200 active:scale-95 cursor-pointer flex items-center gap-1.5 sm:gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
        isPlaying
          ? 'bg-accent text-off-white border-accent'
          : 'bg-deep-dark/90 text-off-white border-off-white/25 hover:border-accent hover:text-off-white'
      }`}
    >
      <span aria-hidden="true">{isPlaying ? '❚❚' : '♪'}</span>
      <span>{isPlaying ? 'Mute Holiday Tune' : 'Holiday Tune'}</span>
    </button>
  );
};

export default ChristmasAudioToggle;
