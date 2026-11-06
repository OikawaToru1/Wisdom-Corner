"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";

const TOTAL_BEADS = 108;
const DEFAULT_TARGET_ROUNDS = 16;

// Local audio path from /public folder
const BACKGROUND_MANTRA_SRC = "/mantra.mp3";

// Pre-calculate mala bead coordinates outside component to avoid SSR hydration mismatches
const BEAD_POSITIONS = Array.from({ length: TOTAL_BEADS }, (_, i) => {
  const radius = 110;
  const center = 150;
  const startAngle = 90 + 360 / TOTAL_BEADS;
  const angle = startAngle + (i * 360) / TOTAL_BEADS;
  const radians = (angle * Math.PI) / 180;

  return {
    x: Number((center + radius * Math.cos(radians)).toFixed(3)),
    y: Number((center + radius * Math.sin(radians)).toFixed(3)),
  };
});

export default function JapaCounterPage() {
  const [count, setCount] = useState<number>(0);
  const [round, setRound] = useState<number>(1);
  const [targetRounds] = useState<number>(DEFAULT_TARGET_ROUNDS);
  const [totalMantras, setTotalMantras] = useState<number>(0);

  const [audioEnabled, setAudioEnabled] = useState<boolean>(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Safe audio playback
  const playAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.35;
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.log("Audio waiting for user interaction:", err);
        });
      }
    }
  }, []);

  // Safe audio pause
  const pauseAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
  }, []);

  // Sync state with audio element
  useEffect(() => {
    if (audioEnabled) {
      playAudio();
    } else {
      pauseAudio();
    }
  }, [audioEnabled, playAudio, pauseAudio]);

  // Bead increment & first-tap audio trigger
  const handleTap = useCallback(() => {
    if (audioEnabled && audioRef.current && audioRef.current.paused) {
      playAudio();
    }

    if (typeof window !== "undefined" && navigator.vibrate) {
      navigator.vibrate(15);
    }

    setCount((prevCount) => {
      if (prevCount + 1 >= TOTAL_BEADS) {
        setRound((prevRound) => prevRound + 1);
        return 0;
      }
      return prevCount + 1;
    });

    setTotalMantras((prev) => prev + 1);
  }, [audioEnabled, playAudio]);

  // Keyboard shortcut support (Spacebar / Enter)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        handleTap();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleTap]);

  // Audio toggle button handler
  const toggleAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    setAudioEnabled((prev) => !prev);
  };

  // Reset counters
  const handleReset = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCount(0);
    setRound(1);
    setTotalMantras(0);
  };

  return (
    <main
      onClick={handleTap}
      className="min-h-screen w-full bg-[#FAF6F0] text-[#36251B] flex flex-col justify-between items-center p-6 sm:p-12 select-none cursor-pointer font-serif"
    >
      {/* Background Audio */}
      <audio ref={audioRef} src={BACKGROUND_MANTRA_SRC} loop preload="auto" />

      {/* Header with Navigation & Controls */}
      <header className="w-full max-w-3xl flex justify-between items-center border-b border-[#EADFCF] pb-4">
        {/* Left Side: Home Button & Title */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          <Link
            href="/"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-[#EFE8DD] hover:bg-[#E2D6C5] text-[#36251B] text-xs font-sans transition-colors border border-[#DECFC0]"
            title="Return to Home Page"
          >
            <span>←</span>
            <span>Home</span>
          </Link>

          <div>
            <h1 className="text-lg sm:text-2xl font-normal tracking-wide">
              Japamālā Meditation
            </h1>
            <p className="text-xs sm:text-sm text-[#8C7A6B] font-sans mt-0.5">
              Round {round} of {targetRounds}
            </p>
          </div>
        </div>

        {/* Right Side: Audio Controls & Total */}
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleAudio}
            className="flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#EFE8DD] hover:bg-[#E2D6C5] text-[#36251B] text-xs font-sans transition-colors border border-[#DECFC0]"
            title="Toggle Background Audio"
          >
            <span>{audioEnabled ? "🔊" : "🔇"}</span>
            <span className="hidden xs:inline">
              {audioEnabled ? "Chanting On" : "Chanting Off"}
            </span>
          </button>

          <div className="text-right font-sans hidden sm:block">
            <span className="text-xs text-[#8C7A6B] uppercase tracking-wider block">
              Total Counted
            </span>
            <span className="text-lg font-medium text-[#36251B]">
              {totalMantras}
            </span>
          </div>
        </div>
      </header>

      {/* Main Counter Section */}
      <section className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center my-auto py-8">
        {/* Visual Mala Ring */}
        <div className="relative flex justify-center items-center">
          <svg viewBox="0 0 300 320" className="w-72 h-72 sm:w-80 sm:h-80">
            <circle
              cx="150"
              cy="150"
              r="110"
              fill="none"
              stroke="#EFE8DD"
              strokeWidth="1.5"
            />

            {/* 108 Beads */}
            {BEAD_POSITIONS.map((pos, i) => {
              const isActive = i < count;
              return (
                <circle
                  key={i}
                  cx={pos.x}
                  cy={pos.y}
                  r={isActive ? 3.6 : 3.0}
                  fill={isActive ? "#D9933B" : "#DED4C5"}
                  className="transition-all duration-200"
                />
              );
            })}

            {/* Meru Bead */}
            <circle cx="150" cy="260" r="7.5" fill="#BF8A43" />
            <path
              d="M146 268 L144 288 M150 268 L150 291 M154 268 L156 288"
              stroke="#BF8A43"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>

          <div className="absolute text-center pointer-events-none transform -translate-y-2">
            <span className="block text-5xl sm:text-6xl font-normal tracking-tight text-[#36251B]">
              {count}
            </span>
            <span className="block text-sm text-[#8C7A6B] font-sans mt-1">
              of {TOTAL_BEADS}
            </span>
          </div>
        </div>

        {/* Mahamantra */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6">
          <div className="text-2xl sm:text-3xl text-[#36251B] leading-relaxed tracking-wide space-y-2">
            <p>Hare Kṛṣṇa Hare Kṛṣṇa</p>
            <p>Kṛṣṇa Kṛṣṇa Hare Hare</p>
            <p>Hare Rāma Hare Rāma</p>
            <p>Rāma Rāma Hare Hare</p>
          </div>
        </div>
      </section>

      {/* Footer Controls */}
      <footer className="w-full max-w-3xl flex flex-col items-center space-y-4 pt-4 border-t border-[#EADFCF]">
        <p className="text-sm text-[#8C7A6B] font-sans text-center">
          Tap anywhere on screen or press{" "}
          <kbd className="px-2 py-0.5 bg-[#EFE8DD] text-[#36251B] rounded border border-[#DECFC0] text-xs font-mono">
            Space
          </kbd>{" "}
          to count each mantra.
        </p>

        <button
          onClick={handleReset}
          className="px-4 py-1.5 rounded-full bg-[#EFE8DD] hover:bg-[#E2D6C5] text-[#36251B] text-xs font-sans transition-colors border border-[#DECFC0]"
        >
          Reset Session
        </button>
      </footer>
    </main>
  );
}
