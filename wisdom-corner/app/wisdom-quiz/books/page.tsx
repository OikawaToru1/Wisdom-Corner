"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import SideBar from "../(main)/SideBar";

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
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 border-2 border-[#4A2316] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm font-medium">Loading books...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full bg-[#FCFAF7]/35 min-h-screen flex flex-col items-center justify-center p-6 text-red-600 gap-4">
        <p className="text-sm font-medium">Error: {error}</p>
        <Link
          href="/"
          className="px-4 py-2 text-xs font-semibold bg-white border border-[#ECE6DD] text-[#2B211C] rounded-lg hover:bg-[#ECE6DD]/40 transition-colors"
        >
          ← Return to Home
        </Link>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="w-full bg-[#FCFAF7]/35 min-h-screen flex flex-col items-center justify-center p-6 text-[#2B211C] gap-4">
        <p className="text-sm font-medium">No books found.</p>
        <Link
          href="/"
          className="px-4 py-2 text-xs font-semibold bg-white border border-[#ECE6DD] text-[#2B211C] rounded-lg hover:bg-[#ECE6DD]/40 transition-colors"
        >
          ← Return to Home
        </Link>
      </div>
    );
  }

  // return (
  //   <div className="w-full bg-[#FCFAF7]/35 min-h-screen flex flex-col justify-between">
  //     <div className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6">
  //       {/* Navigation & Header Section */}
  //       <div className="border-b border-[#ECE6DD] pb-5 space-y-4">
  //         <div className="flex items-center justify-between">
  //           <Link
  //             href="/"
  //             className="inline-flex items-center gap-2 text-xs font-semibold text-[#4A2316] bg-white border border-[#ECE6DD] px-3 py-1.5 rounded-lg hover:border-[#F6B73C] hover:bg-white/80 transition-all shadow-sm"
  //           >
  //             <span>←</span> Back to Home
  //           </Link>
  //           <nav className="text-xs text-[#B4A89F] hidden sm:flex items-center gap-2">
  //             <Link href="/" className="hover:text-[#4A2316] transition-colors">
  //               Home
  //             </Link>
  //             <span>/</span>
  //             <span className="text-[#2B211C] font-medium">Book Library</span>
  //           </nav>
  //         </div>

  //         <div>
  //           <h1 className="text-2xl font-bold text-[#2B211C]">Book Library</h1>
  //           <p className="text-sm text-[#B4A89F] mt-1">
  //             Explore our complete collection of spiritual literature and wisdom
  //             guides.
  //           </p>
  //         </div>
  //       </div>

  //       {/* Scrollable Container with Standard Bookstore Grid */}
  //       <div className="max-h-[calc(100vh-250px)] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-[#ECE6DD] scrollbar-track-transparent">
  //         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pb-6">
  //           {books.map((book) => (
  //             <div key={book._id} className="flex flex-col h-full">
  //               <Link
  //                 href={`/wisdom-quiz/books/${book._id}`}
  //                 className="group flex flex-col h-full bg-white border border-[#ECE6DD] rounded-xl overflow-hidden hover:border-[#F6B73C] hover:shadow-md transition-all cursor-pointer"
  //               >
  //                 {/* Standard Bookstore Image Container (Capped height & aspect-2/3) */}
  //                 <div className="w-full bg-[#FCFAF7] border-b border-[#ECE6DD] p-4 flex items-center justify-center h-64">
  //                   <div className="relative h-full aspect-[2/3] drop-shadow-md group-hover:drop-shadow-xl transition-all duration-300">
  //                     <Image
  //                       src={book.image}
  //                       alt={book.title}
  //                       fill
  //                       sizes="(max-width: 640px) 160px, (max-width: 1024px) 180px, 200px"
  //                       className="object-contain rounded-sm group-hover:scale-105 transition-transform duration-300"
  //                     />
  //                   </div>
  //                 </div>

  //                 {/* Book Info */}
  //                 <div className="flex flex-1 flex-col p-4 space-y-2">
  //                   <h3 className="text-base font-bold text-[#2B211C] line-clamp-1 group-hover:text-[#4A2316] transition-colors">
  //                     {book.title}
  //                   </h3>
  //                   <p className="text-xs font-semibold text-[#4A2316]">
  //                     by {book.author}
  //                   </p>
  //                   <p className="text-xs text-[#B4A89F] line-clamp-2 leading-relaxed">
  //                     {book.description}
  //                   </p>

  //                   <div className="mt-auto pt-3 border-t border-[#ECE6DD]/60 flex items-center justify-between text-xs text-[#B4A89F]">
  //                     <span className="inline-flex items-center px-2 py-0.5 rounded bg-[#FCFAF7] border border-[#ECE6DD] text-[11px] font-medium text-[#2B211C]">
  //                       {book.chapters.length} chapter
  //                       {book.chapters.length !== 1 && "s"}
  //                     </span>
  //                     <span className="text-[#4A2316] font-semibold group-hover:underline">
  //                       Read →
  //                     </span>
  //                   </div>
  //                 </div>
  //               </Link>
  //             </div>
  //           ))}
  //         </div>
  //       </div>
  //     </div>

  //     {/* Footer */}
  //     <footer className="bg-[#FCFAF7] border-t border-[#ECE6DD] text-center text-xs text-[#B4A89F] py-3 mt-auto">
  //       &copy; {new Date().getFullYear()} Wisdom Corner. All rights reserved.
  //     </footer>
  //   </div>
  // );
  return (
    <div className="bg-[#FCFAF7] h-screen w-screen overflow-hidden flex">
      {/* Sidebar - fixed width, non-shrinking */}
      <div className="hidden md:block shrink-0 h-full">
        <SideBar />
      </div>

      {/* Page content: this column scrolls */}
      <div className="flex-1 min-w-0 h-full overflow-y-auto">
        <div className="min-h-full flex flex-col justify-between">
          <div className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6">
            {/* Navigation & Header Section */}
            <div className="border-b border-[#ECE6DD] pb-5 space-y-4">
              <div className="flex items-center justify-between">
                <Link
                  href="/wisdom-quiz"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#4A2316] bg-white border border-[#ECE6DD] px-3 py-1.5 rounded-lg hover:border-[#F6B73C] hover:bg-white/80 transition-all shadow-sm"
                >
                  <span>←</span> Back to Home
                </Link>
                <nav className="text-xs text-[#B4A89F] hidden sm:flex items-center gap-2">
                  <Link
                    href="/wisdom-quiz"
                    className="hover:text-[#4A2316] transition-colors"
                  >
                    Home
                  </Link>
                  <span>/</span>
                  <span className="text-[#2B211C] font-medium">
                    Book Library
                  </span>
                </nav>
              </div>

              <div>
                <h1 className="text-2xl font-bold text-[#2B211C]">
                  Book Library
                </h1>
                <p className="text-sm text-[#B4A89F] mt-1">
                  Explore our complete collection of spiritual literature and
                  wisdom guides.
                </p>
              </div>
            </div>

            {/* Book grid (no inner scroll container anymore) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pb-6">
              {books.map((book) => (
                <div key={book._id} className="flex flex-col h-full">
                  <Link
                    href={`/wisdom-quiz/books/${book._id}`}
                    className="group flex flex-col h-full bg-white border border-[#ECE6DD] rounded-xl overflow-hidden hover:border-[#F6B73C] hover:shadow-md transition-all cursor-pointer"
                  >
                    <div className="w-full bg-[#FCFAF7] border-b border-[#ECE6DD] p-4 flex items-center justify-center h-64">
                      <div className="relative h-full aspect-[2/3] drop-shadow-md group-hover:drop-shadow-xl transition-all duration-300">
                        <Image
                          src={book.image}
                          alt={book.title}
                          fill
                          sizes="(max-width: 640px) 160px, (max-width: 1024px) 180px, 200px"
                          className="object-contain rounded-sm group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-4 space-y-2">
                      <h3 className="text-base font-bold text-[#2B211C] line-clamp-1 group-hover:text-[#4A2316] transition-colors">
                        {book.title}
                      </h3>
                      <p className="text-xs font-semibold text-[#4A2316]">
                        by {book.author}
                      </p>
                      <p className="text-xs text-[#B4A89F] line-clamp-2 leading-relaxed">
                        {book.description}
                      </p>

                      <div className="mt-auto pt-3 border-t border-[#ECE6DD]/60 flex items-center justify-between text-xs text-[#B4A89F]">
                        <span className="inline-flex items-center px-2 py-0.5 rounded bg-[#FCFAF7] border border-[#ECE6DD] text-[11px] font-medium text-[#2B211C]">
                          {book.chapters.length} chapter
                          {book.chapters.length !== 1 && "s"}
                        </span>
                        <span className="text-[#4A2316] font-semibold group-hover:underline">
                          Read →
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <footer className="bg-[#FCFAF7] border-t border-[#ECE6DD] text-center text-xs text-[#B4A89F] py-3">
            &copy; {new Date().getFullYear()} Wisdom Corner. All rights
            reserved.
          </footer>
        </div>
      </div>
    </div>
  );
}
