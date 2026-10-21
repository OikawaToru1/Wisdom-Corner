"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import bookImg from "../../../public/perfectQuestion.jpg";
import Header from "../Header";
import {
  Bookmark,
  BookmarkCheck,
  CircleHelp,
  Clock,
  BookOpen,
  ChevronRight,
} from "lucide-react";

interface BookProps {
  title: string;
  author: string;
  tag: string;
  description: string;
  imageUrl: any;
  questionsCount: number;
  readTime: string;
  chapters: string[];
}

export const Book1: BookProps = {
  title: "Perfect Questions, Perfect Answers",
  author: "Srila Prabhupada",
  tag: "Beginner Friendly",
  description:
    "This book provides a comprehensive understanding of the teachings of Srila Prabhupada, offering insights into the principles of purity, utility, and preaching.",
  imageUrl: bookImg,
  questionsCount: 10,
  readTime: "2 hours",
  chapters: [
    "Chapter 1: Introduction to the Philosophy of Krishna Consciousness",
    "Chapter 2: The Importance of Purity in Life",
    "Chapter 3: Understanding the Concept of Utility",
    "Chapter 4: The Role of Preaching in Spiritual Growth",
    "Chapter 5: The Significance of Devotional Service",
    "Chapter 6: The Path to Self-Realization",
    "Chapter 7: Overcoming Material Desires",
    "Chapter 8: The Power of Chanting the Holy Names",
    "Chapter 9: The Importance of Association with Devotees",
    "Chapter 10: Conclusion and Final Thoughts",
  ],
};

export default function BookPage() {
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);

  const toggleBookmark = () => {
    setIsBookmarked((prev) => !prev);
  };

  return (
    <div className="bg-[#FCFAF7] min-h-screen w-full flex flex-col">
      {/* Header */}
      <Header />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        {/* Hero Banner Card */}
        <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(90deg,#1F1209_0%,#3B2412_20%,#5B3219_45%,#5A3A1C_70%,#5A3A1C_100%)] p-6 md:p-10 shadow-lg text-white">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 z-10 relative">
            {/* Book Cover Image */}
            <div className="shrink-0 w-48 md:w-56 shadow-2xl rounded-xl overflow-hidden border border-white/10">
              <Image
                src={Book1.imageUrl}
                alt={Book1.title}
                width={220}
                height={320}
                className="w-full h-auto object-cover"
                priority
              />
            </div>

            {/* Book Details */}
            <div className="flex-1 space-y-4 text-center md:text-left">
              <span className="inline-block border border-white/20 bg-white/10 backdrop-blur-xs rounded-full px-4 py-1 text-xs font-medium text-amber-200">
                {Book1.tag}
              </span>

              <div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold leading-tight">
                  {Book1.title}
                </h1>
                <p className="text-sm sm:text-base text-amber-200/90 font-medium mt-1">
                  — {Book1.author}
                </p>
              </div>

              <p className="text-white/80 font-light text-sm sm:text-base leading-relaxed max-w-2xl">
                {Book1.description}
              </p>

              {/* Stats Bar */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 pt-2 text-sm text-amber-100">
                <div className="flex items-center gap-2">
                  <CircleHelp className="w-4 h-4 text-[#F6B73C]" />
                  <span>{Book1.questionsCount} Questions</span>
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#F6B73C]" />
                  <span>{Book1.chapters.length} Chapters</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#F6B73C]" />
                  <span>{Book1.readTime}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-4">
                <Link
                  href="/wisdom-quiz/quiz"
                  className="bg-[#F6B73C] text-[#2B211C] hover:bg-[#F6B73C]/90 font-semibold px-6 py-2.5 rounded-lg transition-colors shadow-sm"
                >
                  Start Quiz
                </Link>

                <button
                  type="button"
                  onClick={toggleBookmark}
                  className={`flex items-center gap-2 border px-5 py-2.5 rounded-lg font-medium transition-colors cursor-pointer ${
                    isBookmarked
                      ? "bg-white/20 border-white text-white"
                      : "border-white/30 hover:border-white text-white"
                  }`}
                >
                  {isBookmarked ? (
                    <>
                      <BookmarkCheck className="w-4 h-4 text-[#F6B73C]" />
                      <span>Bookmarked</span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="w-4 h-4" />
                      <span>Bookmark</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Info Grid Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* About Book Card */}
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-[#ECE6DD] shadow-xs space-y-3">
            <div className="flex items-center gap-2.5 text-[#2B211C]">
              <BookOpen className="w-5 h-5 text-[#F6B73C]" />
              <h2 className="text-lg font-bold">About the Book</h2>
            </div>
            <p className="text-[#55473F] text-sm leading-relaxed">
              A profound compilation of questions and answers that delve into
              the essence of Srila Prabhupada's teachings. This book serves as a
              guide for those seeking to deepen their understanding of the
              principles of purity, utility, and preaching, offering insights
              that are both practical and spiritually enriching.
            </p>
          </div>

          {/* Progress Card */}
          <div className="bg-white p-6 rounded-2xl border border-[#ECE6DD] shadow-xs space-y-3">
            <h2 className="text-lg font-bold text-[#2B211C]">Your Progress</h2>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-[#55473F]">
                <span>Completed</span>
                <span>0 / {Book1.chapters.length} Chapters</span>
              </div>
              <div className="w-full bg-[#ECE6DD] h-2 rounded-full overflow-hidden">
                <div className="bg-[#F6B73C] h-full w-0 transition-all duration-300" />
              </div>
              <p className="text-xs text-[#8E8077] pt-1">
                Start reading and taking quizzes to track your overall progress!
              </p>
            </div>
          </div>
        </div>

        {/* Chapters Section */}
        <div className="bg-white p-6 rounded-2xl border border-[#ECE6DD] shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-[#2B211C]">Chapters</h2>
            <span className="text-xs font-medium text-[#8E8077]">
              {Book1.chapters.length} Total Chapters
            </span>
          </div>

          <div className="space-y-3">
            {Book1.chapters.map((chapter, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-xl border border-[#ECE6DD]/70 hover:border-[#F6B73C] hover:bg-[#FFFBF5] transition-all group"
              >
                <span className="text-sm font-medium text-[#2B211C] group-hover:text-[#4A2316]">
                  {chapter}
                </span>

                <Link
                  href="/wisdom-quiz/quiz"
                  className="flex items-center gap-1 text-xs font-semibold bg-[#F8F4EE] hover:bg-[#F6B73C] text-[#2B211C] px-3.5 py-2 rounded-lg transition-colors shrink-0 ml-4"
                >
                  Start Quiz
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
