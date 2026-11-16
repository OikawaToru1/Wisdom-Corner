"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Banner from "./Banner";
import StreakBox from "./StreakBox";
import BookCard from "./BookCard";
import fallbackImage from "../../../public/perfectQuestion.jpg";
import { useBookmarks } from "@/lib/hooks/useBookmark"; 
import { useBookProgress } from "@/lib/hooks/useBookProgress";

interface Question {
  _id: string;
  text: string;
  options: string[];
  correctAnswer: string;
  explanation?: string;
}

interface Chapter {
  _id: string;
  bookId: string;
  number: number;
  title: string;
  questions: Question[];
}

interface Book {
  _id: string;
  title: string;
  author: string;
  description: string;
  image?: string;
  level?: string;
  chapters?: Chapter[];

}

export const BOOK_LEVELS = ["Beginner", "Intermediate", "Advanced"] as const;

// The four filter buttons, always shown in this order
const FILTERS = ["All", ...BOOK_LEVELS] as const;

const navButtonClass =
  "px-3 py-1.5 text-sm font-medium border border-[#ECE6DD] bg-white text-[#2B211C] rounded-md hover:bg-[#ECE6DD]/50 transition-colors cursor-pointer";

export default function Body() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<string>("Advanced");
  const { ids: bookmarkedIds, toggle: toggleBookmark } = useBookmarks();
  const { getBookPercentage} = useBookProgress();

  const currentBooksRef = useRef<HTMLDivElement>(null);
  const categoryBooksRef = useRef<HTMLDivElement>(null);

  // ---- Load books from the same API the Book Library page uses ----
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

  // How many books each button will show, e.g. { All: 4, Beginner: 2, Intermediate: 1, Advanced: 1 }
  const levelCounts = useMemo(() => {
    const counts: Record<string, number> = { All: books.length };
    BOOK_LEVELS.forEach((level) => {
      counts[level] = books.filter((b) => b.level === level).length;
    });
    return counts;
  }, [books]);

  // The books shown under the selected button
  const levelBooks = useMemo(
    () =>
      selectedLevel === "All"
        ? books
        : books.filter((b) => b.level === selectedLevel),
    [books, selectedLevel],
  );

  // Switching buttons starts the slider from the left again
  useEffect(() => {
    categoryBooksRef.current?.scrollTo({ left: 0 });
  }, [selectedLevel]);

  const scrollSlider = (
    ref: React.RefObject<HTMLDivElement | null>,
    direction: "left" | "right",
  ) => {
    if (ref.current) {
      const scrollAmount = 320;
      ref.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  // One slider used by both sections: handles loading, error and empty states too
  const renderSlider = (
    list: Book[],
    ref: React.RefObject<HTMLDivElement | null>,
    emptyText = "No books found.",
  ) => {
    if (loading)
      return <p className="text-sm text-[#B4A89F]">Loading books...</p>;
    if (error)
      return (
        <p className="text-sm text-red-600">Could not load books: {error}</p>
      );
    if (list.length === 0)
      return <p className="text-sm text-[#B4A89F]">{emptyText}</p>;

    return (
      <>
        <div
          ref={ref}
          className="flex gap-4 overflow-x-auto scrollbar-none pb-2 scroll-smooth"
        >
          {list.map((book) => (
            <div className="flex w-80 shrink-0 sm:w-[26rem]" key={book._id}>
              <BookCard
                title={book.title}
                description={book.description}
                imageUrl={book.image || fallbackImage}
                href={`/wisdom-quiz/books/${book._id}`}
                bookmarked={bookmarkedIds.has(book._id)}
                progress={getBookPercentage(book._id, book.chapters?.length)}
                onToggleBookmark={() => toggleBookmark(book)}
              />
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-2 pt-1">
          <button
            onClick={() => scrollSlider(ref, "left")}
            className={navButtonClass}
          >
            Prev
          </button>
          <button
            onClick={() => scrollSlider(ref, "right")}
            className={navButtonClass}
          >
            Next
          </button>
        </div>
      </>
    );
  };

  return (
    <div className="w-full bg-[#FCFAF7]/35 min-h-screen flex flex-col justify-between">
      <div className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        {/* Banner & Streak Section */}
        <div className="w-full flex flex-col lg:flex-row h-auto lg:h-64 gap-4 items-center justify-between">
          <Banner />
          <StreakBox />
        </div>

        {/* Current Books Section */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[#2B211C]">Current Books</h2>
          {renderSlider(books, currentBooksRef)}
        </section>

        {/* Browse by Category Section */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[#2B211C]">
            Browse by Category
          </h2>

          <div>
            <ul className="flex flex-wrap items-center gap-2">
              {FILTERS.map((level) => (
                <li key={level}>
                  <button
                    type="button"
                    onClick={() => setSelectedLevel(level)}
                    aria-pressed={selectedLevel === level}
                    className={`px-4 py-1.5 border rounded-md text-sm font-medium transition-colors cursor-pointer ${
                      selectedLevel === level
                        ? "bg-[#4A2316] text-white shadow-sm"
                        : "border-[#ECE6DD] bg-white text-[#2B211C] hover:border-[#F6B73C]"
                    }`}
                  >
                    {level}
                    {!loading && (
                      <>
                        {" "}
                        <span className="ml-0.5 text-xs opacity-70">
                          {levelCounts[level]}
                        </span>
                      </>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {renderSlider(
            levelBooks,
            categoryBooksRef,
            selectedLevel === "All"
              ? "No books found."
              : `No ${selectedLevel} books yet.`,
          )}
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-[#FCFAF7] border-t border-[#ECE6DD] text-center text-xs text-[#B4A89F] py-3 mt-8">
        &copy; {new Date().getFullYear()} Wisdom Corner. All rights reserved.
      </footer>
    </div>
  );
}