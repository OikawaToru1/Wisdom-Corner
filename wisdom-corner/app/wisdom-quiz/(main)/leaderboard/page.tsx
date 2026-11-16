"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Trophy,
  Flame,
  BookOpen,
  Sparkles,
  Crown,
  ArrowRight,
} from "lucide-react";
import { useAuth } from "@/lib/context/AuthContext";
import { useBookProgress } from "@/lib/hooks/useBookProgress";
import { useStreak } from "@/lib/hooks/useStreaks";

type Timeframe = "weekly" | "all-time";

interface LeaderboardEntry {
  id: string;
  name: string;
  chapters: number;
  streak: number;
  points: number;
  isCurrentUser?: boolean;
}

const SAMPLE_WEEKLY: LeaderboardEntry[] = [
  { id: "1", name: "ArjunaDas", chapters: 18, streak: 14, points: 1840 },
  { id: "2", name: "RadhaPriya", chapters: 15, streak: 11, points: 1520 },
  { id: "3", name: "GovindaSeva", chapters: 12, streak: 9, points: 1260 },
  { id: "4", name: "Madhava108", chapters: 9, streak: 7, points: 950 },
  { id: "5", name: "TulsiDevi", chapters: 7, streak: 5, points: 740 },
  { id: "6", name: "KeshavaK", chapters: 5, streak: 4, points: 520 },
];

const SAMPLE_ALL_TIME: LeaderboardEntry[] = [
  { id: "1", name: "RadhaPriya", chapters: 64, streak: 42, points: 6480 },
  { id: "2", name: "ArjunaDas", chapters: 58, streak: 35, points: 5910 },
  { id: "3", name: "NitaiGauranga", chapters: 49, streak: 28, points: 4960 },
  { id: "4", name: "GovindaSeva", chapters: 41, streak: 21, points: 4150 },
  { id: "5", name: "Madhava108", chapters: 33, streak: 16, points: 3340 },
  { id: "6", name: "TulsiDevi", chapters: 27, streak: 12, points: 2710 },
];

export default function LeaderboardPage() {
  const { user, displayName } = useAuth();
  const { progressMap } = useBookProgress();
  const { currentStreak } = useStreak();

  const [timeframe, setTimeframe] = useState<Timeframe>("weekly");

  const userChapters = useMemo(
    () =>
      Object.values(progressMap).reduce(
        (sum, book) => sum + Object.keys(book.completedChapters ?? {}).length,
        0,
      ),
    [progressMap],
  );

  const userPoints = userChapters * 100 + currentStreak * 15;

  const rankedEntries = useMemo(() => {
    const base =
      timeframe === "weekly" ? [...SAMPLE_WEEKLY] : [...SAMPLE_ALL_TIME];

    const me: LeaderboardEntry = {
      id: "current-user",
      name: user ? displayName : "You (Guest)",
      chapters: userChapters,
      streak: currentStreak,
      points: userPoints,
      isCurrentUser: true,
    };

    return [...base, me].sort((a, b) => b.points - a.points);
  }, [timeframe, user, displayName, userChapters, currentStreak, userPoints]);

  const topThree = rankedEntries.slice(0, 3);
  const myRank = rankedEntries.findIndex((entry) => entry.isCurrentUser) + 1;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 text-[#2B211C]">
      {/* Header + Preview Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFF1DD] border border-[#F6B73C]/40 text-[#4A2316] text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#F6B73C]" />
            Preview · Global Sync Coming Soon
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Leaderboard
          </h1>
          <p className="text-sm text-[#8E8077] mt-1">
            See how your study streak and chapter progress will stack up with
            fellow readers.
          </p>
        </div>

        {/* Timeframe Switcher */}
        <div className="inline-flex self-start rounded-xl bg-white border border-[#ECE6DD] p-1">
          <button
            type="button"
            onClick={() => setTimeframe("weekly")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              timeframe === "weekly"
                ? "bg-[#4A2316] text-white"
                : "text-[#55473F] hover:text-[#2B211C]"
            }`}
          >
            This Week
          </button>
          <button
            type="button"
            onClick={() => setTimeframe("all-time")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              timeframe === "all-time"
                ? "bg-[#4A2316] text-white"
                : "text-[#55473F] hover:text-[#2B211C]"
            }`}
          >
            All-Time
          </button>
        </div>
      </div>

      {/* Top 3 Podium Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {topThree.map((entry, idx) => {
          const rank = idx + 1;
          const level = Math.floor(entry.chapters / 3) + 1;
          const isFirst = rank === 1;

          return (
            <div
              key={entry.id}
              className={`rounded-2xl border p-4 flex flex-col items-center text-center transition-colors ${
                isFirst
                  ? "bg-[#FFFBF5] border-[#F6B73C]"
                  : "bg-white border-[#ECE6DD]"
              } ${entry.isCurrentUser ? "ring-2 ring-[#4A2316]/20" : ""}`}
            >
              <div className="flex items-center gap-1.5 text-xs font-bold mb-3">
                {isFirst ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F6B73C] text-[#2B211C]">
                    <Crown className="w-3.5 h-3.5" /> #1
                  </span>
                ) : (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FCFAF7] border border-[#ECE6DD] text-[#55473F]">
                    #{rank}
                  </span>
                )}
              </div>

              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold uppercase mb-2.5 border ${
                  isFirst
                    ? "bg-[#FFF1DD] border-[#F6B73C] text-[#4A2316]"
                    : "bg-[#FCFAF7] border-[#ECE6DD] text-[#4A2316]"
                }`}
              >
                {entry.name.slice(0, 2)}
              </div>

              <p className="font-bold text-sm text-[#2B211C] truncate max-w-full">
                {entry.name}
              </p>
              <p className="text-xs text-[#8E8077] mt-0.5">
                Level {level} · {entry.points.toLocaleString()} pts
              </p>

              <div className="flex items-center gap-3 mt-3 pt-3 border-t border-[#ECE6DD]/70 w-full justify-center text-xs text-[#55473F]">
                <span className="inline-flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5 text-[#4A2316]" />
                  {entry.chapters} ch
                </span>
                <span className="inline-flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-[#F6B73C]" />
                  {entry.streak}d
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Full Ranked Table */}
      <div className="bg-white rounded-2xl border border-[#ECE6DD] overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#ECE6DD] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-[#F6B73C]" />
            <h2 className="text-sm font-bold text-[#2B211C]">Rankings</h2>
          </div>
          <span className="text-xs text-[#8E8077]">
            Your current standing:{" "}
            <strong className="text-[#4A2316]">#{myRank}</strong>
          </span>
        </div>

        <div className="divide-y divide-[#ECE6DD]/70">
          {rankedEntries.map((entry, idx) => {
            const rank = idx + 1;
            const level = Math.floor(entry.chapters / 3) + 1;

            return (
              <div
                key={entry.id}
                className={`flex items-center justify-between gap-3 px-5 py-3.5 text-sm ${
                  entry.isCurrentUser ? "bg-[#FFFBF5]" : "hover:bg-[#FCFAF7]"
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={`w-6 text-center text-xs font-bold shrink-0 ${
                      rank <= 3 ? "text-[#4A2316]" : "text-[#8E8077]"
                    }`}
                  >
                    #{rank}
                  </span>

                  <span className="w-8 h-8 rounded-full bg-[#FFF1DD] border border-[#F6B73C]/40 text-[#4A2316] text-xs font-bold flex items-center justify-center uppercase shrink-0">
                    {entry.name.slice(0, 2)}
                  </span>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-[#2B211C] truncate">
                        {entry.name}
                      </p>
                      {entry.isCurrentUser && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#4A2316] text-white shrink-0">
                          You
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#8E8077]">
                      Level {level} · {entry.chapters} chapters completed
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <span className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-[#55473F]">
                    <Flame className="w-3.5 h-3.5 text-[#F6B73C]" />
                    {entry.streak}d
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#4A2316] tabular-nums">
                    {entry.points.toLocaleString()} pts
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Subtle Footer Callout */}
      <div className="rounded-2xl border border-[#ECE6DD] bg-[#FFFBF5] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-[#2B211C]">
            {user
              ? "Your local progress is ready for global sync"
              : "Sign in to reserve your username on the leaderboard"}
          </p>
          <p className="text-xs text-[#8E8077] mt-0.5">
            Every completed chapter earns +100 pts and each daily streak adds
            +15 pts.
          </p>
        </div>

        <Link
          href={user ? "/wisdom-quiz/books" : "/login"}
          className="inline-flex items-center justify-center gap-1.5 bg-[#4A2316] hover:bg-[#5D2E1D] text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors shrink-0"
        >
          {user ? "Take a Quiz" : "Sign In"}
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
