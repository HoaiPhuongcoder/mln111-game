import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { stage2Items } from '../data/gameData';

interface Stage2Props {
  onComplete: (score: number) => void;
}

type Answer = 'kha-nang' | 'hien-thuc';

interface ItemState {
  answered: boolean;
  choice: Answer | null;
  correct: boolean;
}

const CONCEPTS = [
  {
    value: 'kha-nang' as const,
    label: 'Khả Năng',
    short: 'KHẢ NĂNG',
    emoji: '💡',
    color: 'amber',
    tagline: 'Chưa xảy ra — chứa đựng tiềm năng',
    def: 'Cái chưa có mặt trong thực tế, nhưng sẽ xuất hiện khi có đủ điều kiện.',
    active: 'border-amber-400 bg-amber-500/20 shadow-amber-500/20 shadow-lg',
    base: 'border-amber-500/40 bg-amber-500/5 hover:bg-amber-500/12 hover:border-amber-400',
    wrong: 'border-red-500/60 bg-red-500/10 opacity-60',
    correct: 'border-amber-400 bg-amber-500/20',
    tag: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    accent: 'text-amber-400',
    bar: 'bg-amber-400',
  },
  {
    value: 'hien-thuc' as const,
    label: 'Hiện Thực',
    short: 'HIỆN THỰC',
    emoji: '✅',
    color: 'emerald',
    tagline: 'Đang tồn tại trong thực tế',
    def: 'Cái đang thực sự tồn tại, đã được hiện thực hóa và có thể quan sát được.',
    active: 'border-emerald-400 bg-emerald-500/20 shadow-emerald-500/20 shadow-lg',
    base: 'border-emerald-500/40 bg-emerald-500/5 hover:bg-emerald-500/12 hover:border-emerald-400',
    wrong: 'border-red-500/60 bg-red-500/10 opacity-60',
    correct: 'border-emerald-400 bg-emerald-500/20',
    tag: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    accent: 'text-emerald-400',
    bar: 'bg-emerald-400',
  },
];

export default function Stage2({ onComplete }: Stage2Props) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [itemState, setItemState] = useState<ItemState>({ answered: false, choice: null, correct: false });
  const [finished, setFinished] = useState(false);
  const [results, setResults] = useState<boolean[]>([]);
  const [showRef, setShowRef] = useState(false);

  const item = stage2Items[currentIdx];
  const total = stage2Items.length;
  const correctConcept = CONCEPTS.find((c) => c.value === item.category)!;

  function handleAnswer(answer: Answer) {
    if (itemState.answered) return;
    const correct = answer === item.category;
    setScore((s) => correct ? s + 10 : s);
    setItemState({ answered: true, choice: answer, correct });
    setResults((r) => [...r, correct]);
  }

  function handleNext() {
    if (currentIdx + 1 >= total) {
      setFinished(true);
    } else {
      setCurrentIdx((i) => i + 1);
      setItemState({ answered: false, choice: null, correct: false });
      setShowRef(false);
    }
  }

  /* ── RESULT SCREEN ─────────────────────────────────────────────────── */
  if (finished) {
    const pct = Math.round((score / (total * 10)) * 100);
    return (
      <div className="min-h-dvh bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 overflow-x-hidden overflow-y-auto flex flex-col text-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="w-full max-w-lg space-y-5 mx-auto px-4 pt-6 pb-safe"
        >
          <div className="text-center space-y-2">
            <motion.div
              animate={{ rotate: [0, -10, 10, -6, 6, 0], scale: [1, 1.15, 1] }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-7xl"
            >🎯</motion.div>
            <h2 className="text-3xl font-black">Màn 2 hoàn thành!</h2>
          </div>

          {/* Score card */}
          <div className="bg-purple-500/10 border border-purple-500/30 rounded-3xl p-6 text-center space-y-3">
            <p className="text-purple-300 text-xs font-bold uppercase tracking-widest">Kết quả</p>
            <p className="text-6xl font-black text-white tabular-nums">
              {score}
              <span className="text-2xl text-slate-400"> / {total * 10}</span>
            </p>
            <div className="h-2 bg-slate-700 rounded-full overflow-hidden mx-2">
              <motion.div
                className="h-full bg-gradient-to-r from-purple-500 to-pink-400 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
              />
            </div>
            <p className="text-purple-300 font-bold">{pct}%</p>
            <div className="flex justify-center gap-2 pt-1">
              {results.map((r, i) => (
                <motion.span
                  key={i}
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: i * 0.07, type: 'spring', stiffness: 300 }}
                  className="text-xl"
                >
                  {r ? '✅' : '❌'}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="grid grid-cols-2 gap-3">
            {CONCEPTS.map((c) => (
              <div key={c.value} className={`rounded-2xl p-4 border ${c.tag} space-y-1`}>
                <p className="text-lg">{c.emoji}</p>
                <p className={`font-black text-sm ${c.accent}`}>{c.short}</p>
                <p className="text-slate-400 text-xs leading-relaxed">{c.def}</p>
              </div>
            ))}
          </div>

          <motion.button
            onClick={() => onComplete(score)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-black text-lg rounded-2xl shadow-lg"
          >
            🔥 Sang màn 3 →
          </motion.button>
        </motion.div>
      </div>
    );
  }

  /* ── GAME SCREEN ───────────────────────────────────────────────────── */
  return (
    <div className="min-h-dvh bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 overflow-x-hidden overflow-y-auto flex flex-col text-white">
      <div className="w-full max-w-lg space-y-4 mx-auto px-4 pt-6 pb-safe">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-1">
          <div className="inline-block bg-purple-500/20 border border-purple-500/40 text-purple-300 text-xs font-bold px-3 py-1 rounded-full tracking-widest uppercase">
            Màn 02 · Khả năng &amp; Hiện thực
          </div>
        </motion.div>

        {/* Progress bar */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="space-y-2">
          <div className="flex justify-between items-center text-sm text-slate-400">
            <span className="font-medium">
              Tình huống <span className="text-white font-bold">{currentIdx + 1}</span> / {total}
            </span>
            <motion.span
              key={score}
              initial={{ scale: 1.5, color: '#fbbf24' }}
              animate={{ scale: 1, color: '#c084fc' }}
              className="font-black"
            >
              ⭐ {score} điểm
            </motion.span>
          </div>
          <div className="flex gap-1.5">
            {Array.from({ length: total }, (_, i) => (
              <motion.div
                key={i}
                className={`h-2 flex-1 rounded-full transition-all duration-400 ${
                  i < results.length
                    ? results[i] ? 'bg-emerald-500' : 'bg-red-500'
                    : i === currentIdx
                    ? 'bg-purple-400'
                    : 'bg-slate-700'
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Quick reference toggle */}
        <div>
          <button
            onClick={() => setShowRef((v) => !v)}
            className="flex items-center gap-2 text-xs text-slate-500 hover:text-slate-300 transition-colors"
          >
            <span className={`transition-transform duration-200 ${showRef ? 'rotate-90' : ''}`}>▶</span>
            {showRef ? 'Ẩn định nghĩa' : 'Xem lại định nghĩa'}
          </button>
          <AnimatePresence>
            {showRef && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden mt-2"
              >
                <div className="grid grid-cols-2 gap-2">
                  {CONCEPTS.map((c) => (
                    <div key={c.value} className={`rounded-xl p-3 border text-xs space-y-0.5 ${c.tag}`}>
                      <p className={`font-black ${c.accent}`}>{c.emoji} {c.short}</p>
                      <p className="text-slate-400 leading-relaxed">{c.def}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Scenario card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0, x: 40, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -40, scale: 0.96 }}
            transition={{ duration: 0.32 }}
            className="bg-slate-800/70 backdrop-blur border border-slate-700/50 rounded-3xl overflow-hidden"
          >
            <div className="h-1 bg-gradient-to-r from-purple-500 to-pink-400 opacity-60" />
            <div className="p-6 space-y-4">
              {/* Question label */}
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
                Tình huống {currentIdx + 1}
              </p>

              {/* Scenario */}
              <div className="flex items-start gap-4">
                <motion.div
                  initial={{ scale: 0.4, rotate: -15 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 240, damping: 16, delay: 0.08 }}
                  className="text-5xl shrink-0"
                >
                  {item.icon}
                </motion.div>
                <div className="space-y-2">
                  <p className="text-white text-lg font-bold leading-snug">{item.text}</p>
                  <p className="text-slate-400 text-sm">
                    Tình huống này thuộc về <span className="text-purple-300 font-semibold">khả năng</span> hay <span className="text-purple-300 font-semibold">hiện thực</span>?
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Answer buttons */}
        <div className="grid grid-cols-2 gap-3">
          {CONCEPTS.map((opt) => {
            let cls = `${opt.base} cursor-pointer`;
            if (itemState.answered) {
              if (opt.value === item.category) cls = `${opt.correct} cursor-default ring-2 ring-offset-2 ring-offset-slate-900 ${opt.value === 'kha-nang' ? 'ring-amber-400' : 'ring-emerald-400'}`;
              else if (itemState.choice === opt.value) cls = `${opt.wrong} cursor-default`;
              else cls = 'border-slate-700/30 bg-slate-800/20 opacity-30 cursor-default';
            }

            return (
              <motion.button
                key={opt.value}
                onClick={() => handleAnswer(opt.value)}
                whileHover={!itemState.answered ? { scale: 1.03, y: -3 } : {}}
                whileTap={!itemState.answered ? { scale: 0.97 } : {}}
                className={`rounded-2xl p-5 border-2 transition-all duration-200 text-left space-y-2 ${cls}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{opt.emoji}</span>
                  {itemState.answered && opt.value === item.category && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                      className="text-lg"
                    >✓</motion.span>
                  )}
                  {itemState.answered && itemState.choice === opt.value && opt.value !== item.category && (
                    <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-lg">✗</motion.span>
                  )}
                </div>
                <div>
                  <p className={`font-black text-sm tracking-wide ${opt.accent}`}>{opt.short}</p>
                  <p className="text-slate-400 text-xs mt-0.5 leading-relaxed">{opt.tagline}</p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Explanation */}
        <AnimatePresence>
          {itemState.answered && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={`rounded-2xl border overflow-hidden ${
                itemState.correct
                  ? 'bg-emerald-500/8 border-emerald-500/30'
                  : 'bg-red-500/8 border-red-500/30'
              }`}
            >
              <div className="p-4 space-y-2">
                {/* Result header */}
                <div className="flex items-center gap-2">
                  <span className="text-xl">{itemState.correct ? '✅' : '❌'}</span>
                  <div>
                    <p className={`font-black text-sm ${itemState.correct ? 'text-emerald-400' : 'text-red-400'}`}>
                      {itemState.correct ? 'Chính xác!' : 'Chưa đúng!'}
                    </p>
                    {!itemState.correct && (
                      <p className="text-xs text-slate-400">
                        Đáp án đúng: <span className={`font-bold ${correctConcept.accent}`}>{correctConcept.short}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-slate-700/50" />

                {/* Explanation */}
                <p className="text-slate-300 text-sm leading-relaxed">{item.explanation}</p>

                {/* Concept definition */}
                <div className={`flex items-start gap-2 rounded-xl px-3 py-2 border ${correctConcept.tag}`}>
                  <span>{correctConcept.emoji}</span>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    <span className={`font-bold ${correctConcept.accent}`}>{correctConcept.short}:</span>{' '}
                    {correctConcept.def}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Next button */}
        <AnimatePresence>
          {itemState.answered && (
            <motion.button
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              onClick={handleNext}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-black text-lg rounded-2xl shadow-lg shadow-purple-500/20"
            >
              {currentIdx + 1 >= total ? '🏆 Xem kết quả màn 2' : 'Câu tiếp theo →'}
            </motion.button>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
