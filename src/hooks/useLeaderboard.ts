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

    const q = query(
      collection(db, 'leaderboard'),
      orderBy('score', 'desc'),
      orderBy('timeMs', 'asc'),
      limit(MAX_ENTRIES),
    );

    const unsub = onSnapshot(
      q,
      (snap) => {
        const list: LeaderboardEntry[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            name:    data.name    as string,
            score:   data.score   as number,
            percent: data.percent as number,
            timeMs:  data.timeMs  as number,
            date:    data.date    as string,
          };
        });
        setEntries(list);
        setOnline(true);
        setLoading(false);
      },
      (_err) => {
        setOnline(false);
        setLoading(false);
      },
    );

    return () => unsub();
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
