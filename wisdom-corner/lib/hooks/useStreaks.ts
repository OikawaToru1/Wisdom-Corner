"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "wisdom_quiz_streak_v1";
const SYNC_EVENT = "wisdom-streak-updated";
const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

interface StreakStorage {
  completedDates: string[]; // Local YYYY-MM-DD strings
  longestStreak: number;
}

export interface WeekDayStatus {
  day: string;
  dateKey: string;
  completed: boolean;
  isToday: boolean;
}

// Formats a Date in the user's LOCAL timezone as YYYY-MM-DD (avoids UTC shift bugs)
function toLocalDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function addDays(date: Date, delta: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + delta);
  return next;
}

function computeCurrentStreak(dateSet: Set<string>, today: Date): number {
  const todayKey = toLocalDateKey(today);
  const yesterdayKey = toLocalDateKey(addDays(today, -1));

  // Streak stays alive if completed today OR yesterday
  let cursor: Date | null = null;
  if (dateSet.has(todayKey)) {
    cursor = today;
  } else if (dateSet.has(yesterdayKey)) {
    cursor = addDays(today, -1);
  } else {
    return 0;
  }

  let count = 0;
  while (cursor && dateSet.has(toLocalDateKey(cursor))) {
    count += 1;
    cursor = addDays(cursor, -1);
  }
  return count;
}

function readStorage(): StreakStorage {
  if (typeof window === "undefined") {
    return { completedDates: [], longestStreak: 0 };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { completedDates: [], longestStreak: 0 };
    const parsed = JSON.parse(raw);
    return {
      completedDates: Array.isArray(parsed.completedDates)
        ? parsed.completedDates
        : [],
      longestStreak:
        typeof parsed.longestStreak === "number" ? parsed.longestStreak : 0,
    };
  } catch {
    return { completedDates: [], longestStreak: 0 };
  }
}

export function useStreak() {
  const [data, setData] = useState<StreakStorage>({
    completedDates: [],
    longestStreak: 0,
  });
  const [hydrated, setHydrated] = useState(false);

  const syncFromStorage = useCallback(() => {
    setData(readStorage());
  }, []);

  useEffect(() => {
    syncFromStorage();
    setHydrated(true);

    window.addEventListener("storage", syncFromStorage);
    window.addEventListener(SYNC_EVENT, syncFromStorage);
    return () => {
      window.removeEventListener("storage", syncFromStorage);
      window.removeEventListener(SYNC_EVENT, syncFromStorage);
    };
  }, [syncFromStorage]);

  // Call this whenever a user completes a chapter quiz or reads a daily verse
  const recordActivity = useCallback(() => {
    const today = new Date();
    const todayKey = toLocalDateKey(today);
    const current = readStorage();
    const dateSet = new Set(current.completedDates);

    if (dateSet.has(todayKey)) return; // Already recorded today

    dateSet.add(todayKey);

    // Keep last 400 days so localStorage never bloats
    const sortedDates = Array.from(dateSet).sort().slice(-400);
    const activeStreak = computeCurrentStreak(new Set(sortedDates), today);
    const nextLongest = Math.max(current.longestStreak, activeStreak);

    const updated: StreakStorage = {
      completedDates: sortedDates,
      longestStreak: nextLongest,
    };

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setData(updated);
    window.dispatchEvent(new Event(SYNC_EVENT));
  }, []);

  const derived = useMemo(() => {
    const today = new Date();
    const todayKey = toLocalDateKey(today);
    const dateSet = new Set(data.completedDates);

    // Build current week (Sun -> Sat) around today
    const startOfWeek = addDays(today, -today.getDay());
    const weekDays: WeekDayStatus[] = DAY_LABELS.map((day, index) => {
      const date = addDays(startOfWeek, index);
      const dateKey = toLocalDateKey(date);
      return {
        day,
        dateKey,
        completed: dateSet.has(dateKey),
        isToday: dateKey === todayKey,
      };
    });

    const currentStreak = computeCurrentStreak(dateSet, today);
    const longestStreak = Math.max(data.longestStreak, currentStreak);
    const completedToday = dateSet.has(todayKey);

    return {
      weekDays,
      currentStreak,
      longestStreak,
      completedToday,
    };
  }, [data]);

  return {
    ...derived,
    hydrated,
    recordActivity,
  };
}
