"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import BookCard from "../BookCard";
import { useBookmarks } from "@/lib/hooks/useBookmark";

interface Book {
  _id: string;
  title: string;
  author: string;
  description: string;
  image?: string;
  level?: string;
}

const CATEGORIES = [
  {
    level: "Beginner",
    blurb: "New to the subject? Start with these easy-to-follow books.",
  },
  {
    level: "Intermediate",
    blurb: "Go deeper into the teachings and how to apply them.",
  },
  {
    level: "Advanced",
    blurb: "Detailed, in-depth study for experienced readers.",
  },
] as const;

export default function CategoriesPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<string>("All");
  const { ids: bookmarkedIds, toggle: toggleBookmark } = useBookmarks();

  useEffect(() => {
    const controller = new AbortController();

    async function loadBooks() {
      try {
        const res = await fetch("/api/books/all", {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        const json = await res.json();
        setBooks(json.data);
      } catch (err: any) {
        if (err.name !== "AbortError")
          setError(err.message ?? "Something went wrong");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadBooks();
    return () => controller.abort();
  }, []);

  const byLevel = useMemo(() => {
    const groups: Record<string, Book[]> = {};
    CATEGORIES.forEach(({ level }) => {
      groups[level] = books.filter((b) => b.level === level);
    });
    return groups;
  }, [books]);

  const other = useMemo(
    () => books.filter((b) => !CATEGORIES.some((c) => c.level === b.level)),
    [books],
  );

  const visibleCategories =
    selected === "All"
      ? CATEGORIES
      : CATEGORIES.filter((c) => c.level === selected);

  const activeCategoryMeta = CATEGORIES.find((c) => c.level === selected);

  const renderBooks = (list: Book[]) => (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {list.map((book) => (
        <BookCard
          key={book._id}
          title={book.title}
          description={book.description}
          imageUrl={book.image || "/perfectQuestion.jpg"}
          href={`/wisdom-quiz/books/${book._id}`}
          bookmarked={bookmarkedIds.has(book._id)}
          onToggleBookmark={() => toggleBookmark(book)}
        />
      ))}
    </div>
  );

  return (
    <div className="min-h-screen w-full bg-[#FCFAF7] flex flex-col justify-between">
      <main className="w-full px-4 py-5 sm:px-6 lg:px-8 space-y-6">
        {/* Top Bar: Title + Back Button */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ECE6DD] pb-4">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-[#2B211C] sm:text-2xl">
              Categories
            </h1>
            <p className="mt-0.5 text-xs text-[#8E8077] sm:text-sm">
              Explore books organized by study depth.
            </p>
          </div>

          <Link
            href="/wisdom-quiz"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#ECE6DD] bg-white px-3 py-1.5 text-xs font-semibold text-[#4A2316] shadow-2xs transition-colors hover:border-[#F6B73C]"
          >
            <span>←</span> Back to Home
          </Link>
        </div>

        {error ? (
          <p className="text-sm text-red-600">Could not load books: {error}</p>
        ) : (
          <>
            {/* Compact Horizontal Category Filter Bar (Never stacks vertically) */}
            <div className="space-y-2.5">
              <div
                role="tablist"
                aria-label="Filter books by category"
                className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
              >
                {/* "All" Pill */}
                <button
                  type="button"
                  role="tab"
                  aria-selected={selected === "All"}
                  onClick={() => setSelected("All")}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                    selected === "All"
                      ? "border-[#4A2316] bg-[#4A2316] text-white shadow-xs"
                      : "border-[#ECE6DD] bg-white text-[#2B211C] hover:border-[#F6B73C]"
                  }`}
                >
                  <span>All Books</span>
                  {!loading && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[11px] leading-none ${
                        selected === "All"
                          ? "bg-white/20 text-white"
                          : "bg-[#FFF1DD] text-[#4A2316]"
                      }`}
                    >
                      {books.length}
                    </span>
                  )}
                </button>

                {/* Level Pills */}
                {CATEGORIES.map(({ level }) => {
                  const isSelected = selected === level;
                  return (
                    <button
                      key={level}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelected(isSelected ? "All" : level)}
                      className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                        isSelected
                          ? "border-[#4A2316] bg-[#4A2316] text-white shadow-xs"
                          : "border-[#ECE6DD] bg-white text-[#2B211C] hover:border-[#F6B73C]"
                      }`}
                    >
                      <span>{level}</span>
                      {!loading && (
                        <span
                          className={`rounded-full px-1.5 py-0.5 text-[11px] leading-none ${
                            isSelected
                              ? "bg-white/20 text-white"
                              : "bg-[#FFF1DD] text-[#4A2316]"
                          }`}
                        >
                          {byLevel[level].length}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Contextual Blurb Strip: Expands only when a specific level is active */}
              {activeCategoryMeta && (
                <div className="flex items-center justify-between gap-3 rounded-lg border border-[#ECE6DD] bg-white px-3.5 py-2 text-xs text-[#8E8077]">
                  <span>
                    <strong className="font-semibold text-[#2B211C]">
                      {activeCategoryMeta.level}:
                    </strong>{" "}
                    {activeCategoryMeta.blurb}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelected("All")}
                    className="shrink-0 font-semibold text-[#4A2316] hover:underline cursor-pointer"
                  >
                    Show all
                  </button>
                </div>
              )}
            </div>

            {/* Books Grid */}
            {loading ? (
              <p className="py-10 text-center text-sm text-[#B4A89F]">
                Loading books...
              </p>
            ) : (
              <div className="space-y-8">
                {visibleCategories.map(({ level, blurb }) => (
                  <section key={level} className="space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#ECE6DD] pb-2">
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        <h2 className="text-base font-bold text-[#2B211C] sm:text-lg">
                          {level}
                        </h2>
                        {selected === "All" && (
                          <span className="text-xs text-[#8E8077]">
                            — {blurb}
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-medium text-[#B4A89F]">
                        {byLevel[level].length}{" "}
                        {byLevel[level].length === 1 ? "book" : "books"}
                      </span>
                    </div>

                    {byLevel[level].length === 0 ? (
                      <p className="rounded-lg border border-dashed border-[#ECE6DD] py-6 text-center text-xs text-[#B4A89F]">
                        No {level} books yet.
                      </p>
                    ) : (
                      renderBooks(byLevel[level])
                    )}
                  </section>
                ))}

                {selected === "All" && other.length > 0 && (
                  <section className="space-y-3">
                    <div className="flex items-baseline justify-between border-b border-[#ECE6DD] pb-2">
                      <h2 className="text-base font-bold text-[#2B211C] sm:text-lg">
                        Other
                      </h2>
                      <span className="text-xs font-medium text-[#B4A89F]">
                        {other.length} {other.length === 1 ? "book" : "books"}
                      </span>
                    </div>
                    {renderBooks(other)}
                  </section>
                )}
              </div>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-10 border-t border-[#ECE6DD] bg-[#FCFAF7] py-3.5 text-center text-xs text-[#B4A89F]">
        &copy; {new Date().getFullYear()} Wisdom Corner. All rights reserved.
      </footer>
    </div>
  );
}
