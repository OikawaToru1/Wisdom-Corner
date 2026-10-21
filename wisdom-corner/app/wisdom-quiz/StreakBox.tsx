import React from "react";
import { Flame, Check } from "lucide-react";

export default function StreakBox() {
  const weekDays = [
    { day: "Sun", completed: true },
    { day: "Mon", completed: false },
    { day: "Tue", completed: false },
    { day: "Wed", completed: false },
    { day: "Thu", completed: false },
    { day: "Fri", completed: false },
    { day: "Sat", completed: false },
  ];

  return (
    <div className="hidden lg:flex lg:flex-col justify-between w-full lg:w-1/3 h-full bg-white rounded-3xl border border-[#ECE6DD] p-5 shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-2 bg-[#F6B73C]/10 rounded-xl">
          <Flame className="w-6 h-6 text-[#F6B73C]" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-[#2B211C]">Daily Streak</h3>
          <p className="text-xs text-[#B4A89F]">Keep the flame burning!</p>
        </div>
      </div>

      {/* Week Days Grid */}
      <div className="flex justify-between items-center my-2">
        {weekDays.map((item, index) => (
          <div key={index} className="flex flex-col items-center gap-1.5">
            <span
              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium transition-colors ${
                item.completed
                  ? "bg-[#F6B73C] text-[#2B211C]"
                  : "border border-[#ECE6DD] text-[#B4A89F] bg-[#FCFAF7]/50"
              }`}
            >
              {item.completed && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
            </span>
            <span className="text-xs font-medium text-[#2B211C]">
              {item.day}
            </span>
          </div>
        ))}
      </div>

      {/* Footer Info */}
      <div className="text-center pt-2 border-t border-[#ECE6DD]/60">
        <p className="text-xs font-semibold text-[#2B211C]">
          Longest Streak: <span className="text-[#F6B73C]">5 days</span>
        </p>
      </div>
    </div>
  );
}
