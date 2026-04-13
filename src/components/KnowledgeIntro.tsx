import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { KnowledgeData } from '../types';

interface KnowledgeIntroProps {
  data: KnowledgeData;
  playerName: string;
  onComplete: () => void;
}

const themeConfig = {
  blue: {
    bg: 'from-slate-900 via-blue-950 to-slate-900',
    badge: 'bg-blue-500/20 border-blue-500/40 text-blue-300',
    accent: 'text-blue-300',
    bar: 'bg-blue-500',
    btn: 'from-blue-600 to-cyan-600',
    stepActive: 'bg-blue-500 border-blue-400',
    stepDone: 'bg-blue-700/60 border-blue-600/40',
    stepPending: 'bg-slate-700/50 border-slate-600/40',
    glow: 'shadow-blue-500/20',
    cardBorder: 'border-blue-500/20',
    highlightBg: 'bg-blue-500/8',
    diagramBg: 'bg-blue-900/40 border-blue-500/30',
  },
  purple: {
    bg: 'from-slate-900 via-purple-950 to-slate-900',
    badge: 'bg-purple-500/20 border-purple-500/40 text-purple-300',
    accent: 'text-purple-300',
    bar: 'bg-purple-500',
    btn: 'from-purple-600 to-pink-600',
    stepActive: 'bg-purple-500 border-purple-400',
    stepDone: 'bg-purple-700/60 border-purple-600/40',
    stepPending: 'bg-slate-700/50 border-slate-600/40',
    glow: 'shadow-purple-500/20',
    cardBorder: 'border-purple-500/20',
    highlightBg: 'bg-purple-500/8',
    diagramBg: 'bg-purple-900/40 border-purple-500/30',
  },
  orange: {
    bg: 'from-slate-900 via-orange-950 to-slate-900',
    badge: 'bg-orange-500/20 border-orange-500/40 text-orange-300',
    accent: 'text-orange-300',
    bar: 'bg-orange-500',
    btn: 'from-orange-600 to-red-600',
    stepActive: 'bg-orange-500 border-orange-400',
    stepDone: 'bg-orange-700/60 border-orange-600/40',
    stepPending: 'bg-slate-700/50 border-slate-600/40',
    glow: 'shadow-orange-500/20',
    cardBorder: 'border-orange-500/20',
    highlightBg: 'bg-orange-500/8',
    diagramBg: 'bg-orange-900/40 border-orange-500/30',
  },
};

export default function KnowledgeIntro({ data, playerName, onComplete }: KnowledgeIntroProps) {
  const [step, setStep] = useState(0);
  const t = themeConfig[data.theme];
  const current = data.steps[step];
  const isLast = step === data.steps.length - 1;

  return (
    <div className={`min-h-dvh bg-gradient-to-br ${t.bg} overflow-x-hidden overflow-y-auto flex flex-col text-white`}>
      <div className="w-full max-w-2xl flex flex-col gap-5 mx-auto px-4 pt-6 pb-safe">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-1"
        >
          <div className={`inline-block border text-xs font-bold px-3 py-1 rounded-full tracking-widest uppercase ${t.badge}`}>
            Màn {data.stageNum} · {data.stageTitle}
          </div>
          <p className="text-slate-400 text-sm">Xin chào <span className="text-white font-semibold">{playerName}</span> — hãy học trước khi chơi!</p>
        </motion.div>

        {/* Step indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex items-center justify-center gap-3"
        >
          {data.steps.map((_s, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 font-bold text-sm transition-all duration-300 ${
                i === step ? t.stepActive + ' text-white shadow-lg ' + t.glow
                : i < step ? t.stepDone + ' text-slate-300'
                : t.stepPending + ' text-slate-500'
              }`}>
                {i < step ? '✓' : i + 1}
              </div>
              {i < data.steps.length - 1 && (
                <motion.div
                  className={`h-0.5 w-10 rounded transition-all duration-500 ${i < step ? t.bar : 'bg-slate-700'}`}
                />
              )}
            </div>
          ))}
        </motion.div>

        {/* Main content card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 50, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -50, scale: 0.97 }}
            transition={{ duration: 0.38, ease: 'easeInOut' }}
            className={`bg-slate-800/60 backdrop-blur border ${t.cardBorder} rounded-3xl overflow-hidden shadow-2xl ${t.glow}`}
          >
            {/* Card top accent bar */}
            <motion.div
              className={`h-1 ${t.bar} opacity-60`}
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            />

            <div className="p-7 space-y-6">
              {/* Icon + title */}
              <div className="flex items-start gap-5">
                <motion.div
                  initial={{ scale: 0.4, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }}
                  className="text-6xl shrink-0"
                >
                  {current.emoji}
                </motion.div>
                <div>
                  <p className={`text-xs font-bold uppercase tracking-widest ${t.accent} mb-1`}>
                    Bước {step + 1} / {data.steps.length}
                  </p>
                  <h2 className="text-2xl font-black text-white leading-tight">{current.title}</h2>
                  <p className="text-slate-400 text-sm mt-0.5">{current.subtitle}</p>
                </div>
              </div>

              {/* Body text */}
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18 }}
                className="text-slate-300 text-base leading-relaxed border-l-2 border-slate-600/50 pl-4"
              >
                {current.body}
              </motion.p>

              {/* Highlights */}
              {current.highlight && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  className="space-y-2"
                >
                  {current.highlight.map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.28 + i * 0.08 }}
                      className={`flex items-start gap-3 bg-slate-700/30 rounded-xl px-4 py-2.5`}
                    >
                      <span className={`font-semibold text-sm leading-relaxed ${h.color}`}>{h.label}</span>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {/* Diagram */}
              {current.diagram && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.93 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.35 }}
                  className={`flex items-center justify-center gap-3 rounded-2xl border p-4 ${t.diagramBg} flex-wrap`}
                >
                  <span className="font-black text-white text-base text-center">{current.diagram.from}</span>
                  <span className="text-slate-400 text-sm italic text-center">{current.diagram.arrow}</span>
                  <span className="font-black text-white text-base text-center">{current.diagram.to}</span>
                </motion.div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex gap-3">
          {step > 0 && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => setStep((s) => s - 1)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-4 bg-slate-700/50 hover:bg-slate-700 border border-slate-600/50 text-slate-300 font-semibold rounded-2xl transition-colors"
            >
              ← Quay lại
            </motion.button>
          )}
          <motion.button
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onClick={() => (isLast ? onComplete() : setStep((s) => s + 1))}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className={`flex-1 py-4 bg-gradient-to-r ${t.btn} text-white font-black text-lg rounded-2xl shadow-lg`}
          >
            {isLast ? '🎮 Vào chơi ngay!' : `Tiếp theo →`}
          </motion.button>
        </div>

        {/* Skip hint */}
        {!isLast && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            onClick={onComplete}
            className="text-slate-600 hover:text-slate-400 text-sm text-center transition-colors"
          >
            Bỏ qua phần giới thiệu →
          </motion.button>
        )}
      </div>
    </div>
  );
}
