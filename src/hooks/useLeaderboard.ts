import { useState, useEffect } from 'react';
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  limit,
  serverTimestamp,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../lib/firebase';
import type { LeaderboardEntry } from '../types';

const MAX_ENTRIES = 20;

export function useLeaderboard() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [online, setOnline] = useState(false);
  const [loading, setLoading] = useState(isFirebaseConfigured);

  useEffect(() => {
    if (!isFirebaseConfigured || !db) {
      setLoading(false);
      return;
    }

    // Chỉ orderBy 1 trường → không cần composite index
    // Sort timeMs (tiebreaker) phía client
    const q = query(
      collection(db, 'leaderboard'),
      orderBy('score', 'desc'),
      limit(MAX_ENTRIES),
    );

    // Dùng biến để có thể gọi unsub() bên trong error handler
    // → ngăn SDK tự retry liên tục khi bị permission denied
    let unsub: (() => void) | undefined;

    unsub = onSnapshot(
      q,
      (snap) => {
        const list: LeaderboardEntry[] = snap.docs
          .map((d) => {
            const data = d.data();
            return {
              name:    data.name    as string,
              score:   data.score   as number,
              percent: data.percent as number,
              timeMs:  (data.timeMs as number) ?? 0,
              date:    data.date    as string,
            };
          })
          .sort((a, b) => b.score - a.score || a.timeMs - b.timeMs);
        setEntries(list);
        setOnline(true);
        setLoading(false);
      },
      (err) => {
        console.error('[Leaderboard] Firestore error:', err.code, err.message);
        unsub?.(); // dừng retry ngay lập tức
        setOnline(false);
        setLoading(false);
      },
    );

    return () => unsub?.();
  }, []);

  async function addEntry(name: string, score: number, percent: number, timeMs: number) {
    if (!isFirebaseConfigured || !db) return;

    await addDoc(collection(db, 'leaderboard'), {
      name,
      score,
      percent,
      timeMs,
      date: new Date().toLocaleDateString('vi-VN'),
      timestamp: serverTimestamp(),
    });
    // onSnapshot listener sẽ tự cập nhật entries
  }

  return { entries, addEntry, online, loading };
}
