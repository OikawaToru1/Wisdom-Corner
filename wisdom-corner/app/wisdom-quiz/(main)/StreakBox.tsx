"use client";

import React from "react";
import { Flame, Check } from "lucide-react";
import { useStreak } from "@/lib/hooks/useStreaks";

export default function StreakBox() {
  const { weekDays, currentStreak, longestStreak, completedToday, hydrated } =
    useStreak();

  return (
    <div className="hidden lg:flex lg:flex-col justify-between w-full lg:w-1/3 h-full bg-white rounded-3xl border border-[#ECE6DD] p-5 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#F6B73C]/10 rounded-xl">
            <Flame
              className={`w-6 h-6 text-[#F6B73C] ${
                hydrated && currentStreak > 0 ? "fill-[#F6B73C]/30" : ""
              }`}
            />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#2B211C]">Daily Streak</h3>
            <p className="text-xs text-[#B4A89F]">
              {!hydrated
                ? "Keep the flame burning!"
                : completedToday
                  ? "Completed for today!"
                  : "Complete a quiz today!"}
            </p>
          </div>
        </div>

        {hydrated && (
          <span className="rounded-full bg-[#FFF1DD] px-2.5 py-1 text-xs font-bold text-[#4A2316] tabular-nums">
            {currentStreak} {currentStreak === 1 ? "day" : "days"}
          </span>
        )}
      </div>

      {/* Week Days Grid */}
      <div className="flex justify-between items-center my-2">
        {weekDays.map((item) => {
          const showCompleted = hydrated && item.completed;
          const showTodayRing = hydrated && item.isToday && !item.completed;

          return (
            <div
              key={item.dateKey}
              className="flex flex-col items-center gap-1.5"
            >
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium transition-colors ${
                  showCompleted
                    ? "bg-[#F6B73C] text-[#2B211C]"
                    : showTodayRing
                      ? "border-2 border-[#F6B73C] text-[#2B211C] bg-[#FFFBF5]"
                      : "border border-[#ECE6DD] text-[#B4A89F] bg-[#FCFAF7]/50"
                }`}
              >
                {showCompleted && (
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                )}
              </span>
              <span
                className={`text-xs font-medium ${
                  hydrated && item.isToday
                    ? "font-bold text-[#4A2316]"
                    : "text-[#2B211C]"
                }`}
              >
                {item.day}
              </span>
            </div>
          );
        })}
      </div>

      {/* Footer Info */}
      <div className="text-center pt-2 border-t border-[#ECE6DD]/60">
        <p className="text-xs font-semibold text-[#2B211C]">
          Longest Streak:{" "}
          <span className="text-[#F6B73C]">
            {hydrated ? longestStreak : 0}{" "}
            {longestStreak === 1 ? "day" : "days"}
          </span>
        </p>
      </div>
    </div>
  );
}
