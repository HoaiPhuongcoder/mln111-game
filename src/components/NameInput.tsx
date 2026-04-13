import { useState } from 'react';
import { motion } from 'framer-motion';

interface NameInputProps {
  onConfirm: (name: string) => void;
}

export default function NameInput({ onConfirm }: NameInputProps) {
  const [name, setName] = useState('');
  const trimmed = name.trim();

  function handleSubmit() {
    if (!trimmed) return;
    onConfirm(trimmed);
  }

  return (
    <div className="min-h-dvh bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 overflow-x-hidden overflow-y-auto flex flex-col items-center justify-center px-6 pt-6 pb-safe text-white">
      {/* Subtle particle bg */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 20 }, (_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-indigo-400/10"
            style={{
              width: 40 + (i * 13 % 80),
              height: 40 + (i * 13 % 80),
              top: `${(i * 47) % 100}%`,
              left: `${(i * 61) % 100}%`,
            }}
            animate={{ scale: [1, 1.3, 1], opacity: [0.04, 0.12, 0.04] }}
            transition={{ duration: 3 + (i % 4), delay: i * 0.3, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-md space-y-8 text-center"
      >
        {/* Icon */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="text-7xl"
        >
          🎓
        </motion.div>

        {/* Heading */}
        <div className="space-y-2">
          <h2 className="text-3xl font-black text-white">Bạn tên gì?</h2>
          <p className="text-slate-400 text-base">
            Tên của bạn sẽ được lưu vào bảng xếp hạng sau khi hoàn thành.
          </p>
        </div>

        {/* Input */}
        <div className="space-y-4">
          <div className="relative">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              maxLength={24}
              placeholder="Nhập tên hoặc biệt danh..."
              autoFocus
              className="w-full bg-slate-800/70 border-2 border-slate-600/60 focus:border-indigo-500 text-white text-xl font-semibold text-center py-4 px-6 rounded-2xl outline-none transition-colors duration-200 placeholder:text-slate-600"
            />
            {trimmed && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-green-400 text-xl"
              >
                ✓
              </motion.div>
            )}
          </div>

          <motion.button
            onClick={handleSubmit}
            disabled={!trimmed}
            whileHover={trimmed ? { scale: 1.04 } : {}}
            whileTap={trimmed ? { scale: 0.96 } : {}}
            className={`w-full py-4 font-black text-xl rounded-2xl transition-all duration-200 ${
              trimmed
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30'
                : 'bg-slate-700/50 text-slate-500 cursor-not-allowed'
            }`}
          >
            🚀 Bắt đầu hành trình
          </motion.button>
        </div>

        {/* Hint */}
        <p className="text-slate-600 text-sm">
          Có thể nhập tên nhóm, tên lớp, hoặc biệt danh bất kỳ
        </p>
      </motion.div>
    </div>
  );
}
