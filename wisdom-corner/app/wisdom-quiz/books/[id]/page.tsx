"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useBookProgress } from "@/lib/hooks/useBookProgress";
import {
  Bookmark,
  BookmarkCheck,
  CircleHelp,
  Clock,
  BookOpen,
  ChevronRight,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import SideBar from "../../(main)/SideBar";
import { useBookmarks } from "@/lib/hooks/useBookmark";

interface ChapterSummary {
  _id: string;
  number: number;
  title: string;
  questions?: any[];
}

interface Book {
  _id: string;
  title: string;
  author: string;
  description: string;
  image: string;
  chapters: ChapterSummary[];
  link?: string;
}

function normalizeExternalUrl(url?: string): string {
  if (!url) return "";
  const trimmed = url.trim();
  if (!trimmed) return "";
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export default function BookDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const {
    progressMap,
    hydrated,
    registerBookChapterCount,
    getBookPercentage,
    isChapterCompleted,
  } = useBookProgress();

  const { ids: bookmarkedIds, toggle } = useBookmarks();
  const isBookmarked = book ? bookmarkedIds.has(book._id) : false;
  const toggleBookmark = () => {
    if (book) toggle(book);
  };

  // 1. Fetch book details (depends ONLY on id so it doesn't loop)
  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const res = await fetch(`/api/books/${id}`, {
          signal: controller.signal,
        });
        const json = await res.json();
        if (!res.ok)
          throw new Error(json.message ?? `Request failed (${res.status})`);
        setBook(json.data);
      } catch (err: any) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    if (id) load();
    return () => controller.abort();
  }, [id]);

  // 2. Sync chapter count into localStorage once book loads
  useEffect(() => {
    if (book?._id && Array.isArray(book.chapters)) {
      registerBookChapterCount(book._id, book.chapters.length);
    }
  }, [book, registerBookChapterCount]);

  if (loading) {
    return (
      <div className="bg-[#FCFAF7] min-h-screen w-full flex items-center justify-center p-6 text-[#2B211C]">
        <p className="text-sm font-medium">Loading book details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-[#FCFAF7] min-h-screen w-full flex flex-col items-center justify-center p-6 text-red-600 gap-4">
        <p className="text-sm font-medium">Error: {error}</p>
        <Link
          href="/wisdom-quiz/books"
          className="text-xs font-semibold bg-[#4A2316] text-white px-4 py-2 rounded-md hover:bg-[#2B211C] transition-colors"
        >
          ← Back to Books
        </Link>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="bg-[#FCFAF7] min-h-screen w-full flex flex-col items-center justify-center p-6 text-[#2B211C] gap-4">
        <p className="text-sm font-medium">Book not found.</p>
        <Link
          href="/wisdom-quiz/books"
          className="text-xs font-semibold bg-[#4A2316] text-white px-4 py-2 rounded-md hover:bg-[#2B211C] transition-colors"
        >
          ← Back to Books
        </Link>
      </div>
    );
  }

  // Dynamic book stats & local progress
  const totalQuestions = book.chapters.reduce(
    (acc, ch) => acc + (ch.questions?.length || 0),
    0,
  );
  const estimatedReadTime = `${Math.max(1, Math.ceil(book.chapters.length * 15))} mins`;

  const completedCount = hydrated
    ? book.chapters.filter((ch) => isChapterCompleted(book._id, ch._id)).length
    : 0;
  const progressPercent = getBookPercentage(book._id, book.chapters.length);

  // Next uncompleted chapter for the Hero CTA button
  const nextChapter =
    book.chapters.find((ch) => !isChapterCompleted(book._id, ch._id)) ??
    book.chapters[0];

  const externalBookUrl = normalizeExternalUrl(book.link);

  return (
    <div className="bg-[#FCFAF7] h-screen w-screen overflow-hidden flex">
      {/* Sidebar - let SideBar handle mobile rail vs desktop width */}
      <div className="shrink-0 h-full">
        <SideBar />
      </div>

      {/* Page content: this column scrolls */}
      <div className="flex-1 min-w-0 h-full overflow-y-auto">
        <div className="min-h-full flex flex-col justify-between">
          <div>
            {/* Main Container */}
            <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
              {/* Back Navigation Link */}
              <div>
                <Link
                  href="/wisdom-quiz/books"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A2316] hover:text-[#2B211C] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to All Books</span>
                </Link>
              </div>

              {/* Hero Banner Card */}
              <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(90deg,#1F1209_0%,#3B2412_20%,#5B3219_45%,#5A3A1C_70%,#5A3A1C_100%)] p-6 md:p-10 shadow-lg text-white">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-8 z-10 relative">
                  {/* Book Cover Image */}
                  <div className="shrink-0 w-48 md:w-56 aspect-[3/4] relative shadow-2xl rounded-xl overflow-hidden border border-white/10 bg-[#FCFAF7]/10">
                    <Image
                      src={book.image}
                      alt={book.title}
                      fill
                      sizes="(max-width: 768px) 192px, 224px"
                      className="object-cover"
                      priority
                    />
                  </div>

                  {/* Book Details */}
                  <div className="flex-1 space-y-4 text-center md:text-left">
                    <span className="inline-block border border-white/20 bg-white/10 backdrop-blur-xs rounded-full px-4 py-1 text-xs font-medium text-amber-200">
                      Spiritual Literature
                    </span>

                    <div>
                      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold leading-tight">
                        {book.title}
                      </h1>
                      <p className="text-sm sm:text-base text-amber-200/90 font-medium mt-1">
                        — {book.author}
                      </p>
                    </div>

                    <p className="text-white/80 font-light text-sm sm:text-base leading-relaxed max-w-2xl line-clamp-4">
                      {book.description}
                    </p>

                    {/* Stats Bar */}
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 pt-2 text-sm text-amber-100">
                      {totalQuestions > 0 && (
                        <div className="flex items-center gap-2">
                          <CircleHelp className="w-4 h-4 text-[#F6B73C]" />
                          <span>{totalQuestions} Questions</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-[#F6B73C]" />
                        <span>{book.chapters.length} Chapters</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#F6B73C]" />
                        <span>{estimatedReadTime}</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-4">
                      {nextChapter && (
                        <Link
                          href={`/wisdom-quiz/books/${book._id}/chapters/${nextChapter._id}`}
                          className="bg-[#F6B73C] text-[#2B211C] hover:bg-[#F6B73C]/90 font-semibold px-6 py-2.5 rounded-lg transition-colors shadow-sm text-sm"
                        >
                          {completedCount > 0 &&
                          completedCount < book.chapters.length
                            ? `Continue Chapter ${nextChapter.number}`
                            : completedCount === book.chapters.length &&
                                book.chapters.length > 0
                              ? "Review Quiz"
                              : "Start Quiz"}
                        </Link>
                      )}

                      {externalBookUrl && (
                        <a
                          href={externalBookUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 hover:border-amber-200 text-amber-100 hover:text-white font-medium px-5 py-2.5 rounded-lg transition-colors text-sm"
                        >
                          <span>Read Book</span>
                          <ExternalLink className="w-4 h-4 text-[#F6B73C]" />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={toggleBookmark}
                        aria-pressed={isBookmarked}
                        className={`flex items-center gap-2 border px-5 py-2.5 rounded-lg font-medium text-sm transition-colors cursor-pointer ${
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
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 text-[#2B211C]">
                      <BookOpen className="w-5 h-5 text-[#F6B73C]" />
                      <h2 className="text-lg font-bold">About the Book</h2>
                    </div>

                    {externalBookUrl && (
                      <a
                        href={externalBookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A2316] hover:text-[#2B211C] underline underline-offset-4"
                      >
                        <span>Read on Vedabase</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                  <p className="text-[#55473F] text-sm leading-relaxed">
                    {book.description}
                  </p>
                </div>

                {/* Live Progress Card */}
                <div className="bg-white p-6 rounded-2xl border border-[#ECE6DD] shadow-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-[#2B211C]">
                      Your Progress
                    </h2>
                    <span className="text-xs font-bold text-[#4A2316] bg-[#FFF1DD] px-2.5 py-0.5 rounded-full tabular-nums">
                      {progressPercent}%
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-semibold text-[#55473F]">
                      <span>Completed</span>
                      <span>
                        {completedCount} / {book.chapters.length} Chapters
                      </span>
                    </div>
                    <div
                      role="progressbar"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={progressPercent}
                      className="w-full bg-[#ECE6DD] h-2 rounded-full overflow-hidden"
                    >
                      <div
                        className={`h-full transition-all duration-300 ${
                          progressPercent === 100
                            ? "bg-emerald-500"
                            : "bg-[#F6B73C]"
                        }`}
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                    <p className="text-xs text-[#8E8077] pt-1">
                      {completedCount === 0
                        ? "Start reading and taking quizzes to track your overall progress!"
                        : completedCount === book.chapters.length
                          ? "Congratulations! You've completed all chapters in this book."
                          : `${book.chapters.length - completedCount} chapter(s) remaining to complete this book.`}
                    </p>
                  </div>
                </div>
              </div>

              {/* Chapters Section */}
              <div className="bg-white p-6 rounded-2xl border border-[#ECE6DD] shadow-xs space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-[#2B211C]">Chapters</h2>
                  <span className="text-xs font-medium text-[#8E8077]">
                    {book.chapters.length} Total Chapters
                  </span>
                </div>

                {book.chapters.length === 0 ? (
                  <p className="text-sm text-[#8E8077]">
                    No chapters available for this book yet.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {book.chapters.map((chapter) => {
                      const done = isChapterCompleted(book._id, chapter._id);
                      const savedResult =
                        progressMap[book._id]?.completedChapters?.[chapter._id];

                      return (
                        <div
                          key={chapter._id}
                          className={`flex items-center justify-between p-4 rounded-xl border transition-all group ${
                            done
                              ? "border-emerald-200 bg-emerald-50/30"
                              : "border-[#ECE6DD]/70 hover:border-[#F6B73C] hover:bg-[#FFFBF5]"
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            {done && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            )}
                            <span className="text-sm font-medium text-[#2B211C] group-hover:text-[#4A2316] truncate">
                              <span className="mr-2 text-[#8E8077]">
                                {chapter.number}.
                              </span>
                              {chapter.title}
                            </span>
                            {done && savedResult && (
                              <span className="hidden sm:inline-block shrink-0 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                                Best: {savedResult.bestScore}/
                                {savedResult.totalQuestions}
                              </span>
                            )}
                          </div>

                          <Link
                            href={`/wisdom-quiz/books/${book._id}/chapters/${chapter._id}`}
                            className={`flex items-center gap-1 text-xs font-semibold px-3.5 py-2 rounded-lg transition-colors shrink-0 ml-4 ${
                              done
                                ? "bg-white border border-emerald-200 text-emerald-800 hover:bg-emerald-100/60"
                                : "bg-[#F8F4EE] hover:bg-[#F6B73C] text-[#2B211C]"
                            }`}
                          >
                            {done ? "Retake Quiz" : "Start Quiz"}
                            <ChevronRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </main>
          </div>

          {/* Footer */}
          <footer className="bg-[#FCFAF7] border-t border-[#ECE6DD] text-center text-xs text-[#B4A89F] py-3 mt-8">
            &copy; {new Date().getFullYear()} Wisdom Corner. All rights
            reserved.
          </footer>
        </div>
      </div>
    </div>
  );
}
