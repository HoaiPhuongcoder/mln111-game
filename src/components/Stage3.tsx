import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { stage3Questions } from '../data/gameData';

interface Stage3Props {
  onComplete: (score: number) => void;
}

type Phase = 'simulation' | 'quiz';

export default function Stage3({ onComplete }: Stage3Props) {
  const [phase, setPhase] = useState<Phase>('simulation');
  const [temperature, setTemperature] = useState(20);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);

  const total = stage3Questions.length;
  const question = stage3Questions[currentQ];

  const waterState = temperature <= 0 ? 'ice' : temperature < 100 ? 'liquid' : 'steam';

  const stateConfig = {
    ice: {
      label: 'BĂNG (Rắn)',
      emoji: '🧊',
      bgGradient: 'from-slate-900 via-cyan-950 to-slate-900',
      desc: 'Phân tử nước liên kết chặt chẽ, dao động tại chỗ',
      textColor: 'text-cyan-300',
      barColor: 'bg-cyan-400',
      badgeBg: 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300',
    },
    liquid: {
      label: 'NƯỚC (Lỏng)',
      emoji: '💧',
      bgGradient: 'from-slate-900 via-blue-950 to-slate-900',
      desc: 'Phân tử chuyển động tự do nhưng còn liên kết với nhau',
      textColor: 'text-blue-300',
      barColor: 'bg-blue-400',
      badgeBg: 'bg-blue-500/20 border-blue-500/40 text-blue-300',
    },
    steam: {
      label: 'HƠI NƯỚC (Khí)',
      emoji: '♨️',
      bgGradient: 'from-slate-900 via-orange-950 to-slate-900',
      desc: 'Phân tử thoát khỏi lực liên kết, bay tự do',
      textColor: 'text-orange-300',
      barColor: 'bg-orange-400',
      badgeBg: 'bg-orange-500/20 border-orange-500/40 text-orange-300',
    },
  };

  const cfg = stateConfig[waterState];
  const tempPercent = ((temperature - -20) / 170) * 100;
  const isAtNode = (temperature >= -1 && temperature <= 1) || (temperature >= 99 && temperature <= 101);

  function handleSelectAnswer(idx: number) {
    if (selected !== null) return;
    setSelected(idx);
    setShowExplanation(true);
    if (idx === question.correctIndex) setScore((s) => s + 10);
  }

  function handleNext() {
    if (currentQ + 1 >= total) {
      onComplete(score);
    } else {
      setCurrentQ((q) => q + 1);
      setSelected(null);
      setShowExplanation(false);
    }
  }

  /* ─── Simulation Phase ─── */
  if (phase === 'simulation') {
    return (
      <motion.div
        key={waterState}
        className={`min-h-dvh bg-gradient-to-br ${cfg.bgGradient} overflow-x-hidden overflow-y-auto flex flex-col text-white`}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="w-full max-w-2xl space-y-5 mx-auto px-4 pt-6 pb-safe">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-1"
          >
            <div className="inline-block bg-orange-500/20 border border-orange-500/40 text-orange-300 text-xs font-bold px-3 py-1 rounded-full tracking-widest uppercase">
              Màn 03 · Quy luật Lượng - Chất
            </div>
            <p className="text-slate-400 text-sm">Kéo thanh nhiệt để quan sát "bước nhảy"</p>
          </motion.div>

          {/* State card */}
          <motion.div
            layout
            className="bg-slate-800/60 backdrop-blur border border-slate-700/50 rounded-2xl p-6 text-center space-y-4"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={waterState}
                initial={{ scale: 0.5, rotate: -20, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                exit={{ scale: 0.5, rotate: 20, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                className="text-7xl"
              >
                {cfg.emoji}
              </motion.div>
            </AnimatePresence>

            <div>
              <motion.p
                key={waterState + '-label'}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`text-2xl font-black ${cfg.textColor}`}
              >
                {cfg.label}
              </motion.p>
              <p className="text-slate-400 text-sm mt-1">{cfg.desc}</p>
            </div>

            {/* Temperature big number */}
            <motion.div
              key={temperature}
              className="text-5xl font-black text-white tabular-nums"
            >
              {temperature}°C
            </motion.div>

            {/* Phase timeline */}
            <div className="flex items-center justify-center gap-1.5 text-xs flex-wrap">
              {['🧊 Băng', '─', '0°C', '─', '💧 Nước', '─', '100°C', '─', '♨️ Hơi'].map((seg, i) => {
                const isActive =
                  (seg === '🧊 Băng' && waterState === 'ice') ||
                  (seg === '💧 Nước' && waterState === 'liquid') ||
                  (seg === '♨️ Hơi' && waterState === 'steam') ||
                  (seg === '0°C' && temperature <= 1 && temperature >= -1) ||
                  (seg === '100°C' && temperature >= 99 && temperature <= 101);
                return (
                  <span key={i} className={`px-1.5 py-0.5 rounded font-semibold transition-colors duration-300 ${isActive ? 'bg-white/15 text-white' : 'text-slate-600'}`}>
                    {seg}
                  </span>
                );
              })}
            </div>
          </motion.div>

          {/* Slider */}
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-5 space-y-4">
            <div className="flex justify-between text-xs text-slate-400">
              <span>-20°C ❄️</span>
              <span className="font-semibold text-slate-300">🌡️ Kéo để thay đổi nhiệt độ</span>
              <span>🔥 150°C</span>
            </div>

            {/* Custom slider track */}
            <div className="relative h-4 rounded-full bg-slate-700 cursor-pointer">
              <motion.div
                className={`absolute left-0 top-0 h-full rounded-full ${cfg.barColor} opacity-70`}
                animate={{ width: `${tempPercent}%` }}
                transition={{ duration: 0.05 }}
              />
              <input
                type="range"
                min={-20}
                max={150}
                value={temperature}
                onChange={(e) => setTemperature(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              {/* Thumb visual */}
              <motion.div
                className="absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white shadow-lg border-2 border-slate-400 pointer-events-none"
                animate={{ left: `calc(${tempPercent}% - 10px)` }}
                transition={{ duration: 0.05 }}
              />
              {/* Node markers */}
              <div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-cyan-400 border-2 border-slate-900 pointer-events-none"
                style={{ left: `calc(${((0 - -20) / 170) * 100}% - 6px)` }} />
              <div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-orange-400 border-2 border-slate-900 pointer-events-none"
                style={{ left: `calc(${((100 - -20) / 170) * 100}% - 6px)` }} />
            </div>

            {/* Node callout */}
            <AnimatePresence>
              {isAtNode && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className={`rounded-xl p-3 border text-sm font-semibold text-center ${
                    temperature <= 1 ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300' : 'bg-orange-500/10 border-orange-500/40 text-orange-300'
                  }`}
                >
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                    className="inline-block"
                  >
                    ⚡
                  </motion.span>{' '}
                  <strong>ĐIỂM NÚT {temperature <= 1 ? '0°C' : '100°C'}!</strong>{' '}
                  — {temperature <= 1 ? 'Băng → Nước (bước nhảy về chất!)' : 'Nước → Hơi (bước nhảy về chất!)'}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Theory box */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-slate-800/40 border border-amber-500/20 rounded-2xl p-4 space-y-2 text-sm"
          >
            <p className="font-bold text-amber-400">📜 Quy luật Lượng - Chất:</p>
            <div className="space-y-1 text-slate-300">
              <p>🔢 <strong className="text-white">LƯỢNG</strong> biến đổi dần (nhiệt độ tăng từng độ)</p>
              <p>↓ Tích lũy đến <strong className="text-yellow-400">điểm nút</strong> → vượt giới hạn độ</p>
              <p>💥 <strong className="text-white">CHẤT</strong> thay đổi đột biến — "<strong className="text-yellow-400">bước nhảy</strong>"</p>
              <p>🔄 Chất mới quy định phạm vi biến đổi của lượng mới</p>
            </div>
          </motion.div>

          <motion.button
            onClick={() => setPhase('quiz')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="w-full py-4 bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold text-lg rounded-xl"
          >
            📝 Kiểm tra kiến thức →
          </motion.button>
        </div>
      </motion.div>
    );
  }

  /* ─── Quiz Phase ─── */
  return (
    <div className="min-h-dvh bg-gradient-to-br from-slate-900 via-orange-950 to-slate-900 overflow-x-hidden overflow-y-auto flex flex-col text-white">
      <div className="w-full max-w-2xl space-y-5 mx-auto px-4 pt-6 pb-safe">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-1"
        >
          <div className="inline-block bg-orange-500/20 border border-orange-500/40 text-orange-300 text-xs font-bold px-3 py-1 rounded-full tracking-widest uppercase">
            Màn 03 · Quiz Lượng - Chất
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="space-y-2">
          <div className="flex justify-between text-sm text-slate-400">
            <span>Câu {currentQ + 1} / {total}</span>
            <motion.span key={score} initial={{ scale: 1.4, color: '#fbbf24' }} animate={{ scale: 1, color: '#fb923c' }} className="font-semibold">
              ⭐ {score} điểm
            </motion.span>
          </div>
          <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-orange-500 to-red-400 rounded-full"
              animate={{ width: `${(currentQ / total) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQ}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ duration: 0.35 }}
            className="bg-slate-800/60 backdrop-blur border border-slate-700/50 rounded-2xl p-6 space-y-5"
          >
            <p className="text-white text-lg font-semibold leading-relaxed">{question.question}</p>
            <div className="grid gap-3">
              {question.choices.map((choice, idx) => {
                let style = 'border-slate-600/50 bg-slate-700/30 hover:bg-slate-700/60 hover:border-orange-500/50 cursor-pointer';
                if (selected !== null) {
                  if (idx === question.correctIndex) style = 'border-green-500 bg-green-500/20 cursor-default';
                  else if (idx === selected) style = 'border-red-500 bg-red-500/20 cursor-default';
                  else style = 'border-slate-700/30 bg-slate-800/30 opacity-40 cursor-default';
                }

                return (
                  <motion.button
                    key={idx}
                    onClick={() => handleSelectAnswer(idx)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx }}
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
                          <motion.span initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} className="text-green-400 text-lg">✓</motion.span>
                        )}
                        {selected === idx && idx !== question.correctIndex && (
                          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-red-400 text-lg">✗</motion.span>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        <AnimatePresence>
          {showExplanation && (
            <motion.div
              initial={{ opacity: 0, y: 12, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
              className={`rounded-xl p-4 border text-sm leading-relaxed overflow-hidden ${
                selected === question.correctIndex ? 'bg-green-500/10 border-green-500/30 text-green-300' : 'bg-red-500/10 border-red-500/30 text-red-300'
              }`}
            >
              <p className="font-bold mb-1">{selected === question.correctIndex ? '✅ Chính xác!' : '❌ Chưa đúng!'}</p>
              <p className="text-slate-300">{question.explanation}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showExplanation && (
            <motion.button
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              onClick={handleNext}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="w-full py-4 bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold text-lg rounded-xl"
            >
              {currentQ + 1 >= total ? '🏆 Xem kết quả tổng' : 'Câu tiếp theo →'}
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
