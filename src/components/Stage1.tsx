import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { stage1Questions } from '../data/gameData';

interface Stage1Props {
  onComplete: (score: number) => void;
}

export default function Stage1({ onComplete }: Stage1Props) {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [direction, setDirection] = useState(1);

  const question = stage1Questions[currentQ];
  const total = stage1Questions.length;

  function handleSelect(idx: number) {
    if (selected !== null) return;
    setSelected(idx);
    setShowExplanation(true);
    if (idx === question.correctIndex) {
      setScore((s) => s + 10);
    }
  }

  function handleNext() {
    setDirection(1);
    if (currentQ + 1 >= total) {
      onComplete(score + (selected === question.correctIndex ? 0 : 0));
    } else {
      setCurrentQ((q) => q + 1);
      setSelected(null);
      setShowExplanation(false);
    }
  }

  return (
    <div className="min-h-dvh bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 overflow-x-hidden overflow-y-auto flex flex-col text-white">
      <div className="w-full max-w-2xl space-y-5 mx-auto px-4 pt-6 pb-safe">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-1"
        >
          <div className="inline-block bg-blue-500/20 border border-blue-500/40 text-blue-300 text-xs font-bold px-3 py-1 rounded-full tracking-widest uppercase">
            Màn 01 · Bản chất &amp; Hiện tượng
          </div>
          <p className="text-slate-400 text-sm">Nhận diện bản chất ẩn sau hiện tượng bề ngoài</p>
        </motion.div>

        {/* Progress */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="space-y-2"
        >
          <div className="flex justify-between text-sm text-slate-400">
            <span>Câu {currentQ + 1} / {total}</span>
            <motion.span
              key={score}
              initial={{ scale: 1.4, color: '#fbbf24' }}
              animate={{ scale: 1, color: '#60a5fa' }}
              className="font-semibold"
            >
              ⭐ {score} điểm
            </motion.span>
          </div>
          <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
              animate={{ width: `${(currentQ / total) * 100}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>
        </motion.div>

        {/* Question card — animates on change */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQ}
            initial={{ opacity: 0, x: direction * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -direction * 60 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="bg-slate-800/60 backdrop-blur border border-slate-700/50 rounded-2xl p-6 space-y-5"
          >
            <div className="flex items-start gap-4">
              <motion.span
                className="text-5xl"
                initial={{ rotate: -15, scale: 0.7 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              >
                {question.icon}
              </motion.span>
              <div>
                <p className="text-xs text-blue-400 font-semibold uppercase tracking-wider mb-1">
                  Hiện tượng quan sát được:
                </p>
                <p className="text-white text-lg font-semibold leading-relaxed">
                  "{question.phenomenon}"
                </p>
                <p className="text-slate-400 text-sm mt-2">👉 Bản chất của hiện tượng này là gì?</p>
              </div>
            </div>

            {/* Choices */}
            <div className="grid gap-3">
              {question.choices.map((choice, idx) => {
                let style = 'border-slate-600/50 bg-slate-700/30 hover:bg-slate-700/60 hover:border-blue-500/50 cursor-pointer';
                if (selected !== null) {
                  if (idx === question.correctIndex) style = 'border-green-500 bg-green-500/20 cursor-default';
                  else if (idx === selected) style = 'border-red-500 bg-red-500/20 cursor-default';
                  else style = 'border-slate-700/30 bg-slate-800/30 opacity-40 cursor-default';
                }

                return (
                  <motion.button
                    key={idx}
                    onClick={() => handleSelect(idx)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.3 }}
                    whileHover={selected === null ? { x: 4 } : {}}
                    whileTap={selected === null ? { scale: 0.98 } : {}}
                    className={`w-full text-left p-4 rounded-xl border transition-colors duration-200 ${style}`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-7 h-7 rounded-full bg-slate-600/50 flex items-center justify-center text-xs font-bold text-slate-300">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="text-sm md:text-base leading-relaxed text-slate-200 flex-1">{choice}</span>
                      <AnimatePresence>
                        {selected !== null && idx === question.correctIndex && (
                          <motion.span
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            className="text-green-400 text-lg"
                          >✓</motion.span>
                        )}
                        {selected === idx && idx !== question.correctIndex && (
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="text-red-400 text-lg"
                          >✗</motion.span>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Explanation */}
        <AnimatePresence>
          {showExplanation && (
            <motion.div
              initial={{ opacity: 0, y: 12, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
              className={`rounded-xl p-4 border text-sm leading-relaxed overflow-hidden ${
                selected === question.correctIndex
                  ? 'bg-green-500/10 border-green-500/30 text-green-300'
                  : 'bg-red-500/10 border-red-500/30 text-red-300'
              }`}
            >
              <p className="font-bold mb-1">
                {selected === question.correctIndex ? '✅ Chính xác!' : '❌ Chưa đúng!'}
              </p>
              <p className="text-slate-300">{question.explanation}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Next button */}
        <AnimatePresence>
          {showExplanation && (
            <motion.button
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              onClick={handleNext}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold text-lg rounded-xl"
            >
              {currentQ + 1 >= total ? '🏆 Xem kết quả màn 1' : 'Câu tiếp theo →'}
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
