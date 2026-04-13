import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { StoryBridgeData } from '../types';

interface StoryBridgeProps {
  data: StoryBridgeData;
  playerName: string;
  onComplete: () => void;
}

const themeConfig = {
  indigo: {
    bg: 'from-slate-900 via-indigo-950 to-slate-900',
    badge: 'bg-indigo-500/20 border-indigo-500/40 text-indigo-300',
    accent: 'text-indigo-300',
    bar: 'bg-indigo-500',
    btn: 'from-indigo-600 to-purple-600',
    glow: 'shadow-indigo-500/20',
    cardBorder: 'border-indigo-500/20',
    cursor: 'bg-indigo-400',
    particle: 'bg-indigo-400/10',
  },
  blue: {
    bg: 'from-slate-900 via-blue-950 to-slate-900',
    badge: 'bg-blue-500/20 border-blue-500/40 text-blue-300',
    accent: 'text-blue-300',
    bar: 'bg-blue-500',
    btn: 'from-blue-600 to-cyan-600',
    glow: 'shadow-blue-500/20',
    cardBorder: 'border-blue-500/20',
    cursor: 'bg-blue-400',
    particle: 'bg-blue-400/10',
  },
  purple: {
    bg: 'from-slate-900 via-purple-950 to-slate-900',
    badge: 'bg-purple-500/20 border-purple-500/40 text-purple-300',
    accent: 'text-purple-300',
    bar: 'bg-purple-500',
    btn: 'from-purple-600 to-pink-600',
    glow: 'shadow-purple-500/20',
    cardBorder: 'border-purple-500/20',
    cursor: 'bg-purple-400',
    particle: 'bg-purple-400/10',
  },
  orange: {
    bg: 'from-slate-900 via-orange-950 to-slate-900',
    badge: 'bg-orange-500/20 border-orange-500/40 text-orange-300',
    accent: 'text-orange-300',
    bar: 'bg-orange-500',
    btn: 'from-orange-600 to-red-600',
    glow: 'shadow-orange-500/20',
    cardBorder: 'border-orange-500/20',
    cursor: 'bg-orange-400',
    particle: 'bg-orange-400/10',
  },
};

const CHAR_SPEED = 28; // ms per character

export default function StoryBridge({ data, playerName, onComplete }: StoryBridgeProps) {
  const t = themeConfig[data.theme];

  // lineIndex: which line we're on; charIndex: how many chars revealed in current line
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [allDone, setAllDone] = useState(false);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const currentLine = data.lines[lineIndex] ?? '';
  const isLastLine = lineIndex === data.lines.length - 1;
  const lineFullyShown = charIndex >= currentLine.length;

  // Typewriter effect
  useEffect(() => {
    if (allDone) return;
    if (lineFullyShown) return;

    timerRef.current = setInterval(() => {
      setCharIndex((c) => {
        const next = c + 1;
        if (next >= currentLine.length) {
          clearInterval(timerRef.current!);
        }
        return next;
      });
    }, CHAR_SPEED);

    return () => clearInterval(timerRef.current!);
  }, [lineIndex, allDone, lineFullyShown, currentLine.length]);

  // Click anywhere on the card = skip / advance
  function handleCardClick() {
    if (!lineFullyShown) {
      // Instant-reveal current line
      clearInterval(timerRef.current!);
      setCharIndex(currentLine.length);
      return;
    }
    if (!isLastLine) {
      // Move to next line
      setLineIndex((l) => l + 1);
      setCharIndex(0);
    } else {
      // All lines shown
      setAllDone(true);
    }
  }

  // Particles (deterministic)
  const particles = Array.from({ length: 18 }, (_, i) => ({
    w: 30 + (i * 17) % 60,
    top: (i * 43) % 100,
    left: (i * 61) % 100,
    dur: 3 + (i % 4),
    delay: i * 0.25,
  }));

  return (
    <div
      className={`min-h-dvh bg-gradient-to-br ${t.bg} overflow-x-hidden overflow-y-auto flex flex-col text-white`}
    >
      {/* Background particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {particles.map((p, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full ${t.particle}`}
            style={{ width: p.w, height: p.w, top: `${p.top}%`, left: `${p.left}%` }}
            animate={{ scale: [1, 1.4, 1], opacity: [0.04, 0.14, 0.04] }}
            transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-xl flex flex-col gap-6 mx-auto px-4 pt-6 pb-safe">

        {/* Scene badge */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <span className={`inline-block border text-xs font-bold px-3 py-1 rounded-full tracking-widest uppercase ${t.badge}`}>
            {data.scene}
          </span>
        </motion.div>

        {/* Story card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          onClick={handleCardClick}
          className={`cursor-pointer bg-slate-800/60 backdrop-blur border ${t.cardBorder} rounded-3xl overflow-hidden shadow-2xl ${t.glow} select-none`}
        >
          {/* top bar */}
          <motion.div
            className={`h-1 ${t.bar} opacity-60`}
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6 }}
          />

          <div className="p-8 space-y-6">
            {/* Emoji */}
            <motion.div
              initial={{ scale: 0.3, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 240, damping: 16, delay: 0.15 }}
              className="text-6xl text-center"
            >
              {data.emoji}
            </motion.div>

            {/* Completed lines */}
            <div className="space-y-3 min-h-[80px]">
              {data.lines.slice(0, lineIndex).map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-slate-300 text-base leading-relaxed"
                >
                  {line}
                </motion.p>
              ))}

              {/* Current line typewriter */}
              <AnimatePresence mode="wait">
                <motion.p
                  key={lineIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-white text-base leading-relaxed font-medium"
                >
                  {currentLine.slice(0, charIndex)}
                  {!lineFullyShown && (
                    <span className={`inline-block w-0.5 h-4 ml-0.5 align-middle ${t.cursor} animate-pulse`} />
                  )}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Tap hint */}
            <AnimatePresence>
              {!allDone && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.8 }}
                  className="text-slate-600 text-xs text-center"
                >
                  {lineFullyShown && !isLastLine ? 'Nhấn để tiếp tục câu chuyện →' : lineFullyShown ? 'Nhấn để sẵn sàng →' : 'Nhấn để bỏ qua →'}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Player greeting + CTA button */}
        <AnimatePresence>
          {allDone && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-3 text-center"
            >
              <p className={`text-sm ${t.accent} font-semibold`}>
                Sẵn sàng chưa, <span className="text-white">{playerName}</span>?
              </p>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={onComplete}
                className={`w-full py-4 bg-gradient-to-r ${t.btn} text-white font-black text-lg rounded-2xl shadow-lg`}
              >
                {data.cta}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Skip entire bridge */}
        {!allDone && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            onClick={onComplete}
            className="text-slate-600 hover:text-slate-400 text-sm text-center transition-colors"
          >
            Bỏ qua →
          </motion.button>
        )}
      </div>
    </div>
  );
}
