import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { LeaderboardEntry } from '../types';
import { formatTime } from '../lib/formatTime';

interface IntroScreenProps {
  onStart: () => void;
  entries: LeaderboardEntry[];
  online: boolean;
  loading: boolean;
}

const stages = [
  {
    num: '01',
    title: 'Bản chất & Hiện tượng',
    desc: 'Nhận diện bản chất ẩn sau hiện tượng bề ngoài',
    color: 'from-blue-500/15 to-cyan-600/10',
    border: 'border-blue-500/25',
    accent: 'text-blue-400',
    icon: '🔍',
    max: 50,
  },
  {
    num: '02',
    title: 'Khả năng & Hiện thực',
    desc: 'Phân biệt cái đang tồn tại và cái tiềm năng',
    color: 'from-purple-500/15 to-pink-600/10',
    border: 'border-purple-500/25',
    accent: 'text-purple-400',
    icon: '⚡',
    max: 60,
  },
  {
    num: '03',
    title: 'Quy luật Lượng - Chất',
    desc: 'Mô phỏng sự chuyển hóa biện chứng',
    color: 'from-orange-500/15 to-red-600/10',
    border: 'border-orange-500/25',
    accent: 'text-orange-400',
    icon: '📊',
    max: 40,
  },
];

const medals = ['🥇', '🥈', '🥉'];

const stars = Array.from({ length: 55 }, (_, i) => ({
  w: ((i * 17 + 3) % 3) + 1,
  top: (i * 31 + 7) % 100,
  left: (i * 53 + 11) % 100,
  delay: (i * 0.13) % 3,
  dur: 2 + (i % 3),
  opacity: 0.06 + ((i * 7) % 10) * 0.04,
}));

export default function IntroScreen({ onStart, entries, online, loading }: IntroScreenProps) {
  const [tab, setTab] = useState<'home' | 'leaderboard'>('home');

  return (
    <div className="min-h-dvh bg-[#080c14] overflow-x-hidden overflow-y-auto flex flex-col text-white">

      {/* Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {stars.map((s, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{ width: s.w, height: s.w, top: `${s.top}%`, left: `${s.left}%`, opacity: s.opacity }}
            animate={{ opacity: [s.opacity, s.opacity * 5, s.opacity] }}
            transition={{ duration: s.dur, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
        <div className="absolute rounded-full blur-3xl bg-indigo-700/10 w-[420px] h-[420px] -top-24 -left-20" />
        <div className="absolute rounded-full blur-3xl bg-purple-700/8 w-[320px] h-[320px] top-[60%] left-[70%]" />
        <div className="absolute rounded-full blur-3xl bg-amber-600/5 w-[240px] h-[240px] top-[35%] left-[40%]" />
        <div
          className="absolute inset-0 opacity-[0.022]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #6366f1 1px, transparent 1px), linear-gradient(to bottom, #6366f1 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-2xl flex flex-col gap-5 mx-auto px-4 pt-6 pb-safe">

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="text-center space-y-3"
        >
          
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block bg-amber-500/12 border border-amber-500/30 text-amber-300 text-xs font-bold px-4 py-1.5 rounded-full tracking-widest uppercase"
          >
            Triết học Mác - Lênin
          </motion.span>

          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28 }}>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight leading-none">
              <span className="text-white">TRIẾT HỌC</span>
              <br />
              <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-amber-300 bg-clip-text text-transparent">
                HÀNH TRÌNH
              </span>
            </h1>
            <p className="mt-3 text-slate-400 text-base font-light">
              Khám phá phạm trù và quy luật biện chứng qua hành trình tri thức
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.42 }}
            className="flex justify-center gap-8"
          >
            {[
              { val: '3', lbl: 'Màn chơi' },
              { val: '15', lbl: 'Câu hỏi' },
              { val: '150', lbl: 'Điểm tối đa' },
            ].map((s) => (
              <div key={s.lbl} className="text-center">
                <p className="text-white font-black text-xl leading-none">{s.val}</p>
                <p className="text-slate-600 text-xs mt-0.5">{s.lbl}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Tab switcher */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.48 }}
          className="flex bg-slate-800/50 border border-slate-700/40 rounded-2xl p-1 gap-1"
        >
          {(['home', 'leaderboard'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 ${
                tab === t
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {t === 'home' ? '🎮 Màn chơi' : (
                <span className="flex items-center justify-center gap-1.5">
                  <span>🏆 Bảng xếp hạng{entries.length ? ` (${entries.length})` : ''}</span>
                  <span className={`w-1.5 h-1.5 rounded-full ${online ? 'bg-emerald-400' : 'bg-slate-500'}`} title={online ? 'Dữ liệu online' : 'Offline'} />
                </span>
              )}
            </button>
          ))}
        </motion.div>

        {/* Tab content */}
        <AnimatePresence mode="wait">

          {tab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 14 }}
              transition={{ duration: 0.22 }}
              className="space-y-3"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {stages.map((stage, i) => (
                  <motion.div
                    key={stage.num}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + i * 0.09 }}
                    whileHover={{ scale: 1.03, y: -3 }}
                    className={`bg-gradient-to-br ${stage.color} border ${stage.border} rounded-2xl p-5 cursor-default`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-2xl">{stage.icon}</span>
                      <span className={`text-[10px] font-black ${stage.accent} bg-slate-900/50 px-2 py-0.5 rounded-full tracking-widest`}>
                        MÀN {stage.num}
                      </span>
                    </div>
                    <h3 className="font-black text-white text-sm leading-tight">{stage.title}</h3>
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed">{stage.desc}</p>
                    <div className="flex items-center gap-2 mt-3">
                      <div className="h-1 flex-1 bg-slate-700/60 rounded-full" />
                      <span className={`text-xs font-bold ${stage.accent}`}>{stage.max}đ</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.button
                onClick={onStart}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="relative w-full py-5 overflow-hidden rounded-2xl font-black text-xl text-white shadow-2xl shadow-amber-500/25"
                style={{ background: 'linear-gradient(135deg, #f59e0b, #ea580c 55%, #f59e0b)', backgroundSize: '200%' }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                  animate={{ x: ['-120%', '220%'] }}
                  transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.8, ease: 'easeInOut' }}
                />
                <span className="relative z-10">🚀 BẮT ĐẦU HÀNH TRÌNH</span>
              </motion.button>

              <p className="text-center text-slate-700 text-xs">
                Triết học Mác - Lênin · Sản phẩm học tập sáng tạo
              </p>
            </motion.div>
          )}

          {tab === 'leaderboard' && (
            <motion.div
              key="leaderboard"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.22 }}
              className="space-y-3"
            >
              {loading ? (
                <div className="text-center py-14 space-y-3">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="text-4xl inline-block"
                  >⏳</motion.div>
                  <p className="text-slate-500 text-sm">Đang tải dữ liệu...</p>
                </div>
              ) : entries.length === 0 ? (
                <div className="text-center py-14 space-y-3">
                  <p className="text-5xl">📋</p>
                  <p className="text-slate-400 font-semibold">Bảng xếp hạng đang trống</p>
                  <p className="text-slate-600 text-sm">Hãy là người đầu tiên hoàn thành hành trình!</p>
                  <motion.button
                    onClick={onStart}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className="mt-2 px-8 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-black rounded-2xl text-sm shadow-lg"
                  >
                    🚀 Chơi ngay
                  </motion.button>
                </div>
              ) : (
                <>
                  {entries.length >= 2 && (
                    <div className="flex items-end justify-center gap-2 pt-1 pb-2">
                      {([1, 0, 2] as number[]).filter((r) => entries[r] != null).map((rank) => {
                        const e = entries[rank];
                        const podiumH = rank === 0 ? 'h-24' : rank === 1 ? 'h-16' : 'h-12';
                        const podiumStyle =
                          rank === 0
                            ? 'bg-amber-500/25 border-amber-500/40'
                            : rank === 1
                            ? 'bg-slate-500/20 border-slate-500/30'
                            : 'bg-orange-700/20 border-orange-700/30';
                        return (
                          <motion.div
                            key={rank}
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: rank * 0.08 }}
                            className="flex flex-col items-center gap-1 flex-1 min-w-0"
                          >
                            <span className="text-2xl">{medals[rank]}</span>
                            <p className="text-xs font-bold text-white truncate w-full text-center px-1">{e.name}</p>
                            <p className={`text-xs font-black ${rank === 0 ? 'text-amber-400' : 'text-slate-300'}`}>{e.score}đ</p>
                            <div className={`w-full ${podiumH} rounded-t-xl border ${podiumStyle} flex items-center justify-center`}>
                              <span className="text-slate-400 font-black text-sm">#{rank + 1}</span>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  )}

                  <div className="space-y-2">
                    {entries.map((e, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className={`flex items-center gap-3 rounded-2xl px-4 py-3 border ${
                          i === 0
                            ? 'bg-amber-500/10 border-amber-500/30'
                            : i < 3
                            ? 'bg-slate-700/25 border-slate-600/25'
                            : 'bg-slate-800/25 border-slate-700/20'
                        }`}
                      >
                        <div className="w-8 text-center font-black text-lg shrink-0">
                          {medals[i] ?? <span className="text-slate-500 text-sm font-bold">#{i + 1}</span>}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`font-bold truncate ${i === 0 ? 'text-amber-300' : 'text-white'}`}>{e.name}</p>
                          <p className="text-slate-600 text-xs">{e.date}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className={`font-black text-base ${i === 0 ? 'text-amber-400' : 'text-slate-300'}`}>{e.score} <span className="text-xs font-normal text-slate-500">đ</span></p>
                          <p className="text-slate-500 text-xs">⏱ {formatTime(e.timeMs)}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <motion.button
                    onClick={onStart}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-black text-base rounded-2xl shadow-lg shadow-amber-500/15"
                  >
                    🔥 Thách thức bản thân
                  </motion.button>
                </>
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
