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

// ── localStorage key (used as offline cache / fallback) ──────────
const LS_KEY = 'triet-hoc-leaderboard';
const MAX_ENTRIES = 20;

function lsLoad(): LeaderboardEntry[] {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? (JSON.parse(raw) as LeaderboardEntry[]) : [];
  } catch {
    return [];
  }
}

function lsSave(entries: LeaderboardEntry[]) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(entries));
  } catch { /* ignore */ }
}

// ── hook ─────────────────────────────────────────────────────────
export function useLeaderboard() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>(lsLoad);
  const [online, setOnline] = useState(false);

  // Subscribe to Firestore real-time updates (if configured)
  useEffect(() => {
    if (!isFirebaseConfigured || !db) return;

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
            name: data.name as string,
            score: data.score as number,
            percent: data.percent as number,
            timeMs: data.timeMs as number,
            date: data.date as string,
          };
        });
        setEntries(list);
        lsSave(list); // keep local cache in sync
        setOnline(true);
      },
      (_err) => {
        // Firestore read failed — fall back to localStorage silently
        setOnline(false);
      },
    );

    return () => unsub();
  }, []);

  async function addEntry(name: string, score: number, percent: number, timeMs: number) {
    const newEntry: LeaderboardEntry = {
      name,
      score,
      percent,
      timeMs,
      date: new Date().toLocaleDateString('vi-VN'),
    };

    if (isFirebaseConfigured && db) {
      try {
        await addDoc(collection(db, 'leaderboard'), {
          ...newEntry,
          timestamp: serverTimestamp(),
        });
        // onSnapshot will update `entries` automatically
        return;
      } catch {
        // Fall through to localStorage
      }
    }

    // Offline fallback
    const updated = [...lsLoad(), newEntry]
      .sort((a, b) => b.score - a.score || a.timeMs - b.timeMs)
      .slice(0, MAX_ENTRIES);
    lsSave(updated);
    setEntries(updated);
  }

  function clearLeaderboard() {
    lsSave([]);
    setEntries([]);
  }

  return { entries, addEntry, clearLeaderboard, online };
}
