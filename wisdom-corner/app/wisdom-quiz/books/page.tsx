"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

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
  image: string;
  chapters: Chapter[];
}

interface BooksResponse {
  message: string;
  data: Book[];
}

export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // References for the 3 horizontal sliders
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const row3Ref = useRef<HTMLDivElement>(null);

  const rowRefs = [row1Ref, row2Ref, row3Ref];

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

  useEffect(() => {
    const controller = new AbortController();

    async function loadBooks() {
      try {
        const res = await fetch("/api/books/all", {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        const json: BooksResponse = await res.json();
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

  if (loading) {
    return (
      <div className="w-full bg-[#FCFAF7]/35 min-h-screen flex items-center justify-center p-6 text-[#2B211C]">
        <p className="text-sm font-medium">Loading books...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full bg-[#FCFAF7]/35 min-h-screen flex items-center justify-center p-6 text-red-600">
        <p className="text-sm font-medium">Error: {error}</p>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="w-full bg-[#FCFAF7]/35 min-h-screen flex items-center justify-center p-6 text-[#2B211C]">
        <p className="text-sm font-medium">No books found.</p>
      </div>
    );
  }

  // Distribute books evenly across 3 rows
  const booksPerRow = Math.ceil(books.length / 3);
  const rows = [
    { title: "Featured Collection", books: books.slice(0, booksPerRow) },
    {
      title: "Popular Recommendations",
      books: books.slice(booksPerRow, booksPerRow * 2),
    },
    { title: "All Available Books", books: books.slice(booksPerRow * 2) },
  ].filter((row) => row.books.length > 0);

  return (
    <div className="w-full bg-[#FCFAF7]/35 min-h-screen flex flex-col justify-between">
      <div className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        {/* Header Title Section */}
        <div className="border-b border-[#ECE6DD] pb-4">
          <h1 className="text-2xl font-bold text-[#2B211C]">Book Library</h1>
          <p className="text-sm text-[#B4A89F] mt-1">
            Explore our complete collection of spiritual literature and wisdom
            guides.
          </p>
        </div>

        {/* 3 Slider Rows */}
        {rows.map((row, rowIndex) => {
          const currentRef = rowRefs[rowIndex];

          return (
            <section key={rowIndex} className="space-y-4">
              <h2 className="text-xl font-bold text-[#2B211C]">{row.title}</h2>

              <div
                ref={currentRef}
                className="flex gap-4 overflow-x-auto scrollbar-none pb-2 scroll-smooth"
              >
                {row.books.map((book) => (
                  <div className="shrink-0 w-72 md:w-80" key={book._id}>
                    <Link
                      href={`/wisdom-quiz/books/${book._id}`}
                      className="group flex flex-col h-full bg-white border border-[#ECE6DD] rounded-xl overflow-hidden hover:border-[#F6B73C] transition-all cursor-pointer shadow-sm"
                    >
                      <div className="relative aspect-[4/3] w-full bg-[#FCFAF7] border-b border-[#ECE6DD]">
                        <Image
                          src={book.image}
                          alt={book.title}
                          fill
                          sizes="(max-width: 768px) 288px, 320px"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>

                      <div className="flex flex-1 flex-col p-4 space-y-2">
                        <h3 className="text-base font-bold text-[#2B211C] line-clamp-1">
                          {book.title}
                        </h3>
                        <p className="text-xs font-medium text-[#4A2316]">
                          by {book.author}
                        </p>
                        <p className="text-xs text-[#B4A89F] line-clamp-2 leading-relaxed">
                          {book.description}
                        </p>
                        <div className="mt-auto pt-3 border-t border-[#ECE6DD]/60 flex items-center justify-between text-xs text-[#B4A89F]">
                          <span>
                            {book.chapters.length} chapter
                            {book.chapters.length !== 1 && "s"}
                          </span>
                          <span className="text-[#4A2316] font-medium group-hover:underline">
                            Read →
                          </span>
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>

              {/* Prev / Next controls per row */}
              <div className="flex justify-end gap-2 pt-1">
                <button
                  onClick={() => scrollSlider(currentRef, "left")}
                  className="px-3 py-1.5 text-sm font-medium border border-[#ECE6DD] bg-white text-[#2B211C] rounded-md hover:bg-[#ECE6DD]/50 transition-colors cursor-pointer"
                >
                  Prev
                </button>
                <button
                  onClick={() => scrollSlider(currentRef, "right")}
                  className="px-3 py-1.5 text-sm font-medium border border-[#ECE6DD] bg-white text-[#2B211C] rounded-md hover:bg-[#ECE6DD]/50 transition-colors cursor-pointer"
                >
                  Next
                </button>
              </div>
            </section>
          );
        })}
      </div>

      {/* Footer */}
      <footer className="bg-[#FCFAF7] border-t border-[#ECE6DD] text-center text-xs text-[#B4A89F] py-3 mt-8">
        &copy; {new Date().getFullYear()} Wisdom Corner. All rights reserved.
      </footer>
    </div>
  );
}
