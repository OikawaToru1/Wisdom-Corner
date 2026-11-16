"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Flame, Check, ChevronRight, BookOpen } from "lucide-react";
import { useStreak } from "@/lib/hooks/useStreaks";
import { useBookProgress } from "@/lib/hooks/useBookProgress";

interface BookSummary {
  _id: string;
  title: string;
  author: string;
  image?: string;
  chapters?: { _id: string }[] | string[];
}

export default function MyProgressPage() {
  const {
    weekDays,
    currentStreak,
    longestStreak,
    completedToday,
    hydrated: streakHydrated,
  } = useStreak();

  const {
    progressMap,
    hydrated: progressHydrated,
    getBookPercentage,
  } = useBookProgress();

  const [books, setBooks] = useState<BookSummary[]>([]);
  const [loadingBooks, setLoadingBooks] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function loadBooks() {
      try {
        const res = await fetch("/api/books/all", { signal: controller.signal });
        const contentType = res.headers.get("content-type") ?? "";
        if (!res.ok || !contentType.includes("application/json")) return;
        const json = await res.json();
        if (Array.isArray(json.data)) {
          setBooks(json.data);
        }
      } catch (err: any) {
        if (err.name !== "AbortError") {
          console.error("Failed to fetch books:", err);
        }
      } finally {
        if (!controller.signal.aborted) setLoadingBooks(false);
      }
    }

    loadBooks();
    return () => controller.abort();
  }, []);

  const hydrated = streakHydrated && progressHydrated;

  const stats = useMemo(() => {
    if (!hydrated) {
      return {
        completedChapters: 0,
        completedBooks: 0,
        accuracy: 0,
        bookRows: [] as {
          book: BookSummary;
          completedCount: number;
          totalChapters: number;
          percentage: number;
          bestAccuracy: number;
          lastActivity: string;
        }[],
      };
    }

    let completedChapters = 0;
    let completedBooks = 0;
    let totalCorrect = 0;
    let totalQuestions = 0;

    const bookRows: {
      book: BookSummary;
      completedCount: number;
      totalChapters: number;
      percentage: number;
      bestAccuracy: number;
      lastActivity: string;
    }[] = [];

    for (const book of books) {
      const entry = progressMap[book._id];
      const completedMap = entry?.completedChapters ?? {};
      const results = Object.values(completedMap);
      const completedCount = results.length;

      if (completedCount === 0) continue;

      const totalChapters =
        (Array.isArray(book.chapters) && book.chapters.length > 0
          ? book.chapters.length
          : entry?.totalChapters) || completedCount;

      const percentage = getBookPercentage(book._id, totalChapters);

      let bookCorrect = 0;
      let bookQuestions = 0;
      let latestTimestamp = "";

      for (const r of results) {
        bookCorrect += r.bestScore;
        bookQuestions += r.totalQuestions;
        if (r.completedAt > latestTimestamp) {
          latestTimestamp = r.completedAt;
        }
      }

      completedChapters += completedCount;
      totalCorrect += bookCorrect;
      totalQuestions += bookQuestions;
      if (percentage >= 100) completedBooks += 1;

      bookRows.push({
        book,
        completedCount,
        totalChapters,
        percentage,
        bestAccuracy:
          bookQuestions > 0
            ? Math.round((bookCorrect / bookQuestions) * 100)
            : 0,
        lastActivity: latestTimestamp,
      });
    }

    bookRows.sort((a, b) => b.lastActivity.localeCompare(a.lastActivity));

    return {
      completedChapters,
      completedBooks,
      accuracy:
        totalQuestions > 0
          ? Math.round((totalCorrect / totalQuestions) * 100)
          : 0,
      bookRows,
    };
  }, [hydrated, books, progressMap, getBookPercentage]);

  return (
    <div className="min-h-full flex flex-col justify-between text-[#2B211C]">
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2B211C]">
              My Progress
            </h1>
            <p className="text-xs sm:text-sm text-[#8E8077] mt-0.5">
              Your reading streak and chapter quiz completion
            </p>
          </div>

          <Link
            href="/wisdom-quiz/books"
            className="bg-[#4A2316] hover:bg-[#5D2E1D] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors shrink-0"
          >
            Browse Books
          </Link>
        </div>

        {/* Top Summary Strip + Weekly Streak */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Streak Card — matches dashboard StreakBox styling */}
          <div className="bg-white rounded-2xl border border-[#ECE6DD] p-6 shadow-xs flex flex-col justify-between space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#F6B73C]/10 rounded-xl">
                  <Flame className="w-5 h-5 text-[#F6B73C]" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-[#2B211C]">
                    Daily Streak
                  </h2>
                  <p className="text-xs text-[#8E8077]">
                    {!hydrated
                      ? "Keep the flame burning!"
                      : completedToday
                        ? "Completed for today"
                        : "Complete a quiz today"}
                  </p>
                </div>
              </div>

              <span className="text-lg font-bold text-[#4A2316]">
                {hydrated ? currentStreak : 0}d
              </span>
            </div>

            <div className="flex justify-between items-center">
              {weekDays.map((item) => {
                const done = hydrated && item.completed;
                const isTodayPending =
                  hydrated && item.isToday && !item.completed;

                return (
                  <div
                    key={item.dateKey}
                    className="flex flex-col items-center gap-1.5"
                  >
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium transition-colors ${
                        done
                          ? "bg-[#F6B73C] text-[#2B211C]"
                          : isTodayPending
                            ? "border-2 border-[#F6B73C] bg-[#FFFBF5] text-[#2B211C]"
                            : "border border-[#ECE6DD] bg-[#FCFAF7] text-[#B4A89F]"
                      }`}
                    >
                      {done && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                    </span>
                    <span
                      className={`text-xs ${
                        hydrated && item.isToday
                          ? "font-bold text-[#4A2316]"
                          : "font-medium text-[#55473F]"
                      }`}
                    >
                      {item.day}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-[#ECE6DD]/60 flex justify-between text-xs">
              <span className="text-[#8E8077]">Longest Streak</span>
              <span className="font-semibold text-[#2B211C]">
                {hydrated ? longestStreak : 0}{" "}
                {longestStreak === 1 ? "day" : "days"}
              </span>
            </div>
          </div>

          {/* Overview Metrics Card */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-[#ECE6DD] p-6 shadow-xs flex flex-col justify-between space-y-5">
            <div className="flex items-center gap-2 text-[#2B211C]">
              <BookOpen className="w-4 h-4 text-[#F6B73C]" />
              <h2 className="text-sm font-bold">Study Overview</h2>
            </div>

            <div className="grid grid-cols-3 divide-x divide-[#ECE6DD]">
              <div className="pr-4">
                <p className="text-xs text-[#8E8077]">Chapters Done</p>
                <p className="text-2xl sm:text-3xl font-bold text-[#2B211C] mt-1">
                  {stats.completedChapters}
                </p>
              </div>

              <div className="px-4">
                <p className="text-xs text-[#8E8077]">Books Completed</p>
                <p className="text-2xl sm:text-3xl font-bold text-[#2B211C] mt-1">
                  {stats.completedBooks}
                </p>
              </div>

              <div className="pl-4">
                <p className="text-xs text-[#8E8077]">Quiz Accuracy</p>
                <p className="text-2xl sm:text-3xl font-bold text-[#4A2316] mt-1">
                  {stats.accuracy}%
                </p>
              </div>
            </div>

            <p className="text-xs text-[#8E8077] pt-3 border-t border-[#ECE6DD]/60">
              Progress is saved automatically in this browser as you complete
              chapter quizzes.
            </p>
          </div>
        </div>

        {/* Book Progress List */}
        <div className="bg-white rounded-2xl border border-[#ECE6DD] p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#2B211C]">Your Books</h2>
            <span className="text-xs text-[#8E8077]">
              {stats.bookRows.length}{" "}
              {stats.bookRows.length === 1 ? "Book" : "Books"}
            </span>
          </div>

          {loadingBooks || !hydrated ? (
            <p className="text-sm text-[#8E8077] py-4">Loading progress...</p>
          ) : stats.bookRows.length === 0 ? (
            <div className="rounded-xl border border-[#ECE6DD] bg-[#FCFAF7] p-6 text-center space-y-3">
              <p className="text-sm font-medium text-[#55473F]">
                You haven&apos;t completed any chapter quizzes yet.
              </p>
              <Link
                href="/wisdom-quiz/books"
                className="inline-block bg-[#F6B73C] hover:bg-[#F6B73C]/90 text-[#2B211C] text-xs font-semibold px-5 py-2.5 rounded-lg transition-colors"
              >
                Start Your First Quiz
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {stats.bookRows.map(
                ({
                  book,
                  completedCount,
                  totalChapters,
                  percentage,
                  bestAccuracy,
                }) => (
                  <Link
                    key={book._id}
                    href={`/wisdom-quiz/books/${book._id}`}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-[#ECE6DD]/80 hover:border-[#F6B73C] hover:bg-[#FFFBF5] transition-all group"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="relative w-12 h-16 rounded-lg overflow-hidden border border-[#ECE6DD] bg-[#FCFAF7] shrink-0">
                        <Image
                          src={book.image || "/perfectQuestion.jpg"}
                          alt={book.title}
                          fill
                          sizes="48px"
                          className="object-contain p-1"
                        />
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-[#2B211C] group-hover:text-[#4A2316] truncate">
                          {book.title}
                        </h3>
                        <p className="text-xs text-[#8E8077] truncate">
                          {book.author} · {bestAccuracy}% accuracy
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 sm:w-72 shrink-0">
                      <div className="flex-1 space-y-1.5">
                        <div className="flex justify-between text-xs font-semibold text-[#55473F]">
                          <span>
                            {completedCount} / {totalChapters} Chapters
                          </span>
                          <span>{percentage}%</span>
                        </div>
                        <div className="w-full h-2 bg-[#ECE6DD] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#F6B73C] rounded-full transition-all duration-300"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>

                      <ChevronRight className="w-4 h-4 text-[#8E8077] group-hover:text-[#4A2316] shrink-0" />
                    </div>
                  </Link>
                ),
              )}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#FCFAF7] border-t border-[#ECE6DD] text-center text-xs text-[#B4A89F] py-3 mt-8">
        &copy; {new Date().getFullYear()} Wisdom Corner. All rights reserved.
      </footer>
    </div>
  );
}
