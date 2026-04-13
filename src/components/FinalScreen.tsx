import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { LeaderboardEntry } from '../types';
import { formatTime } from '../lib/formatTime';

interface FinalScreenProps {
  stage1Score: number;
  stage2Score: number;
  stage3Score: number;
  playerName: string;
  timeMs: number;
  entries: LeaderboardEntry[];
  onRestart: () => void;
}

const MAX_SCORE = 150;

const stageList = (s1: number, s2: number, s3: number) => [
  { num: '01', name: 'Bản chất & Hiện tượng', score: s1, max: 50, bar: 'from-blue-500 to-cyan-400', border: 'border-blue-500/30', bg: 'from-blue-500/10 to-blue-600/10', text: 'text-blue-400' },
  { num: '02', name: 'Khả năng & Hiện thực', score: s2, max: 60, bar: 'from-purple-500 to-pink-400', border: 'border-purple-500/30', bg: 'from-purple-500/10 to-purple-600/10', text: 'text-purple-400' },
  { num: '03', name: 'Quy luật Lượng - Chất', score: s3, max: 40, bar: 'from-orange-500 to-red-400', border: 'border-orange-500/30', bg: 'from-orange-500/10 to-red-500/10', text: 'text-orange-400' },
];

const confetti = Array.from({ length: 32 }, (_, i) => ({
  x: (i * 37 + 5) % 100,
  delay: (i * 0.09) % 2,
  dur: 1.6 + (i % 4) * 0.4,
  color: ['#fbbf24', '#60a5fa', '#a78bfa', '#34d399', '#f87171', '#fb923c'][i % 6],
  size: 5 + (i % 5) * 2,
  rotate: i % 2 === 0 ? 360 : -360,
}));

const medals = ['🥇', '🥈', '🥉'];

export default function FinalScreen({
  stage1Score, stage2Score, stage3Score,
  playerName, timeMs, entries, onRestart,
}: FinalScreenProps) {
  const total = stage1Score + stage2Score + stage3Score;
  const percent = Math.round((total / MAX_SCORE) * 100);

  const rank =
    percent >= 90 ? { label: 'Triết Gia Bậc Thầy', emoji: '🏆', color: 'text-amber-400', desc: 'Xuất sắc! Bạn nắm vững triết học Mác-Lênin!', epilogue: 'Ba con dấu vỡ tan hoàn toàn. Cuốn sách cổ bật mở, tỏa ra luồng sáng rực rỡ — và dòng chữ cuối cùng hiện ra: "Người nắm được bản chất của vạn vật, chính là người làm chủ tư duy."' } :
    percent >= 70 ? { label: 'Học Giả Tiến Bộ', emoji: '🎖️', color: 'text-slate-200', desc: 'Rất tốt! Còn một vài điểm cần ôn thêm.', epilogue: 'Cuốn sách hé mở, ánh sáng le lói qua từng trang. Hành trình của bạn chưa kết thúc — đây chỉ là khởi đầu của một tư duy sâu sắc hơn.' } :
    percent >= 50 ? { label: 'Người Học Nhiệt Huyết', emoji: '📖', color: 'text-amber-600', desc: 'Cố gắng tốt! Hãy ôn luyện thêm nhé.', epilogue: 'Các con dấu rung chuyển nhưng chưa hoàn toàn mở ra. Cuốn sách thì thầm: "Quay lại, ôn luyện thêm — con đường triết học không có lối tắt."' } :
    { label: 'Triết Học Nhập Môn', emoji: '🌱', color: 'text-slate-400', desc: 'Hãy xem lại lý thuyết và thử lại!', epilogue: 'Các con dấu vẫn còn đó, vững chắc và im lặng. Cuốn sách đợi bạn — khi nào sẵn sàng, hãy quay lại từ đầu.' };

  const [tab, setTab] = useState<'result' | 'leaderboard'>('result');
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    let v = 0;
    const step = Math.ceil(total / 40);
    const t = setInterval(() => {
      v = Math.min(v + step, total);
      setDisplayScore(v);
      if (v >= total) clearInterval(t);
    }, 28);
    return () => clearInterval(t);
  }, [total]);

  const stages = stageList(stage1Score, stage2Score, stage3Score);
  const myRank = entries.findIndex((e) => e.name === playerName && e.score === total) + 1;

  return (
    <div className="min-h-dvh bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 overflow-x-hidden overflow-y-auto flex flex-col text-white">

      {/* Confetti — only when score ≥ 70% */}
      {percent >= 70 && (
        <div className="fixed inset-0 pointer-events-none">
          {confetti.map((c, i) => (
            <motion.div
              key={i}
              className="absolute rounded-sm"
              style={{ left: `${c.x}%`, top: '-12px', width: c.size, height: c.size, background: c.color }}
              animate={{ y: '110vh', rotate: c.rotate, opacity: [1, 0.7, 0] }}
              transition={{ duration: c.dur, delay: c.delay, repeat: Infinity, ease: 'linear' }}
            />
          ))}
        </div>
      )}

      <div className="relative z-10 w-full max-w-2xl space-y-5 mx-auto px-4 pt-6 pb-safe">

        {/* Trophy + rank */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 14 }}
          className="text-center space-y-2"
        >
          <motion.div
            className="text-7xl"
            animate={{ rotate: [0, -8, 8, -4, 4, 0] }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            {rank.emoji}
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <p className="text-slate-500 text-xs uppercase tracking-widest font-semibold">{playerName} — Danh hiệu</p>
            <h2 className={`text-3xl font-black ${rank.color}`}>{rank.label}</h2>
            <p className="text-slate-400 text-sm mt-0.5">{rank.desc}</p>
            {myRank > 0 && (
              <p className="text-amber-400 text-sm font-semibold mt-1">
                {medals[myRank - 1] ?? '🏅'} Hạng #{myRank} trên bảng xếp hạng
              </p>
            )}
          </motion.div>

        {/* Epilogue */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-3 mx-4 bg-slate-800/50 border border-slate-700/40 rounded-2xl px-5 py-4"
        >
          <p className="text-slate-400 text-sm leading-relaxed italic text-center">
            "{rank.epilogue}"
          </p>
        </motion.div>
        </motion.div>

        {/* Tab switcher */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex bg-slate-800/60 border border-slate-700/50 rounded-2xl p-1"
        >
          {(['result', 'leaderboard'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 ${
                tab === t
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {t === 'result' ? '📊 Kết quả' : '🏆 Bảng xếp hạng'}
            </button>
          ))}
        </motion.div>

        {/* Tab content */}
        <AnimatePresence mode="wait">

          {/* RESULT TAB */}
          {tab === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              {/* Score */}
              <div className="bg-slate-800/60 border border-slate-700/50 rounded-3xl p-6 text-center space-y-3">
                <div className="flex items-center justify-center gap-4">
                  <p className="text-slate-400 text-sm">Tổng điểm</p>
                  {timeMs > 0 && (
                    <span className="bg-slate-700/60 border border-slate-600/40 text-slate-300 text-xs font-semibold px-2.5 py-1 rounded-full">
                      ⏱ {formatTime(timeMs)}
                    </span>
                  )}
                </div>
                <div className="text-6xl font-black text-white tabular-nums">
                  {displayScore}
                  <span className="text-2xl text-slate-500"> / {MAX_SCORE}</span>
                </div>
                <div className="h-3 bg-slate-700 rounded-full overflow-hidden mx-4">
                  <motion.div
                    className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${percent}%` }}
                    transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
                  />
                </div>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }} className="text-amber-400 font-bold text-lg">
                  {percent}%
                </motion.p>
              </div>

              {/* Stage breakdown */}
              <div className="space-y-2">
                {stages.map((s, i) => (
                  <motion.div
                    key={s.num}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className={`bg-gradient-to-br ${s.bg} border ${s.border} rounded-xl p-4`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className={`text-xs font-bold ${s.text} tracking-widest`}>MÀN {s.num}</span>
                        <span className="text-white text-sm font-semibold">{s.name}</span>
                      </div>
                      <span className={`font-black text-lg ${s.text}`}>
                        {s.score} <span className="text-slate-500 text-sm font-normal">/ {s.max}</span>
                      </span>
                    </div>
                    <div className="h-1.5 bg-slate-700/50 rounded-full overflow-hidden mt-2">
                      <motion.div
                        className={`h-full rounded-full bg-gradient-to-r ${s.bar}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${(s.score / s.max) * 100}%` }}
                        transition={{ duration: 0.8, delay: 0.7 + i * 0.1 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Knowledge summary */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="bg-slate-800/40 border border-amber-500/20 rounded-2xl p-4 space-y-2 text-sm text-slate-300"
              >
                <p className="font-bold text-amber-400">📚 Tóm tắt kiến thức cốt lõi</p>
                <p><span className="text-blue-400 font-semibold">Bản chất & Hiện tượng:</span> Bản chất là cái bên trong, ổn định; Hiện tượng là biểu hiện bề ngoài — đa dạng, có thể méo mó bản chất.</p>
                <p><span className="text-purple-400 font-semibold">Khả năng & Hiện thực:</span> Hiện thực là cái đang tồn tại; Khả năng thành hiện thực khi có đủ điều kiện.</p>
                <p><span className="text-orange-400 font-semibold">Quy luật Lượng - Chất:</span> Lượng tích lũy → Điểm nút → Bước nhảy chất. Chất mới quy định lượng mới.</p>
              </motion.div>
            </motion.div>
          )}

          {/* LEADERBOARD TAB */}
          {tab === 'leaderboard' && (
            <motion.div
              key="leaderboard"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-3"
            >
              {entries.length === 0 ? (
                <div className="text-center py-12 text-slate-500">
                  <p className="text-4xl mb-3">📋</p>
                  <p>Chưa có ai lên bảng xếp hạng!</p>
                  <p className="text-sm mt-1">Hãy là người đầu tiên.</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {entries.map((e, i) => {
                    const isMe = e.name === playerName && e.score === total;
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.06 }}
                        className={`flex items-center gap-4 rounded-2xl px-4 py-3 border transition-all ${
                          isMe
                            ? 'bg-amber-500/15 border-amber-500/40'
                            : i < 3
                            ? 'bg-slate-700/40 border-slate-600/40'
                            : 'bg-slate-800/30 border-slate-700/30'
                        }`}
                      >
                        {/* Rank */}
                        <div className="w-8 text-center font-black text-lg shrink-0">
                          {medals[i] ?? <span className="text-slate-500 text-sm">#{i + 1}</span>}
                        </div>

                        {/* Name */}
                        <div className="flex-1 min-w-0">
                          <p className={`font-bold truncate ${isMe ? 'text-amber-300' : 'text-white'}`}>
                            {e.name} {isMe && <span className="text-xs font-normal text-amber-500">← bạn</span>}
                          </p>
                          <p className="text-slate-500 text-xs">{e.date}</p>
                        </div>

                        {/* Score */}
                        <div className="text-right shrink-0">
                          <p className={`font-black text-lg ${isMe ? 'text-amber-400' : i === 0 ? 'text-amber-400' : 'text-slate-300'}`}>
                            {e.score}
                          </p>
                          <p className="text-slate-500 text-xs">⏱ {formatTime(e.timeMs)}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Restart button */}
        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          onClick={onRestart}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-lg rounded-2xl shadow-lg"
        >
          🔄 Chơi lại từ đầu
        </motion.button>

        <p className="text-center text-slate-600 text-xs pb-2">
          Triết học Mác - Lênin · Sản phẩm học tập sáng tạo
        </p>
      </div>
    </div>
  );
}
