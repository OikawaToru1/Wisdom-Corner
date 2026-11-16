"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "wisdom_quiz_book_progress_v1";
const SYNC_EVENT = "wisdom-book-progress-updated";

export interface ChapterResult {
  bestScore: number;
  totalQuestions: number;
  completedAt: string;
}

export interface BookProgressEntry {
  totalChapters: number;
  completedChapters: Record<string, ChapterResult>;
}

type ProgressMap = Record<string, BookProgressEntry>;

function readProgress(): ProgressMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function useBookProgress() {
  const [progressMap, setProgressMap] = useState<ProgressMap>({});
  const [hydrated, setHydrated] = useState(false);

  const syncFromStorage = useCallback(() => {
    setProgressMap(readProgress());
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

  // Call when a book's details page loads so totalChapters is always accurate
  const registerBookChapterCount = useCallback(
    (bookId: string, totalChapters: number) => {
      if (!bookId || totalChapters <= 0) return;
      const current = readProgress();
      const existing = current[bookId];

      if (existing?.totalChapters === totalChapters) return;

      const updated: ProgressMap = {
        ...current,
        [bookId]: {
          totalChapters,
          completedChapters: existing?.completedChapters ?? {},
        },
      };

      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setProgressMap(updated);
      window.dispatchEvent(new Event(SYNC_EVENT));
    },
    [],
  );

  // Call when a user finishes a chapter quiz
  const recordChapterCompletion = useCallback(
    (params: {
      bookId: string;
      chapterId: string;
      score: number;
      totalQuestions: number;
      totalChapters?: number;
    }) => {
      const { bookId, chapterId, score, totalQuestions, totalChapters } =
        params;
      if (!bookId || !chapterId) return;

      const current = readProgress();
      const existingBook = current[bookId] ?? {
        totalChapters: totalChapters ?? 0,
        completedChapters: {},
      };

      const prevChapter = existingBook.completedChapters[chapterId];
      const bestScore = prevChapter
        ? Math.max(prevChapter.bestScore, score)
        : score;

      const updated: ProgressMap = {
        ...current,
        [bookId]: {
          totalChapters: totalChapters || existingBook.totalChapters,
          completedChapters: {
            ...existingBook.completedChapters,
            [chapterId]: {
              bestScore,
              totalQuestions,
              completedAt: new Date().toISOString(),
            },
          },
        },
      };

      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setProgressMap(updated);
      window.dispatchEvent(new Event(SYNC_EVENT));
    },
    [],
  );

  // Returns 0-100 percentage for BookCard (fallbackTotalChapters comes from book.chapters.length)
  const getBookPercentage = useCallback(
    (bookId: string, fallbackTotalChapters?: number): number => {
      if (!hydrated) return 0;
      const entry = progressMap[bookId];
      if (!entry) return 0;

      const total = fallbackTotalChapters || entry.totalChapters;
      if (!total || total <= 0) return 0;

      const completedCount = Object.keys(entry.completedChapters).length;
      return Math.min(100, Math.round((completedCount / total) * 100));
    },
    [progressMap, hydrated],
  );

  const isChapterCompleted = useCallback(
    (bookId: string, chapterId: string): boolean => {
      if (!hydrated) return false;
      return Boolean(progressMap[bookId]?.completedChapters?.[chapterId]);
    },
    [progressMap, hydrated],
  );

  return {
    progressMap,
    hydrated,
    registerBookChapterCount,
    recordChapterCompletion,
    getBookPercentage,
    isChapterCompleted,
  };
}
