"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Bookmark,
  BookmarkCheck,
  CircleHelp,
  Clock,
  BookOpen,
  ChevronRight,
  ArrowLeft,
} from "lucide-react";
import SideBar from "../../(main)/SideBar";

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
}

export default function BookDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);

  const toggleBookmark = () => {
    setIsBookmarked((prev) => !prev);
  };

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

    if (id) {
      load();
    }
    return () => controller.abort();
  }, [id]);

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

  // Calculate approximate stats dynamically from API data
  const totalQuestions = book.chapters.reduce(
    (acc, ch) => acc + (ch.questions?.length || 0),
    0,
  );
  const estimatedReadTime = `${Math.max(1, Math.ceil(book.chapters.length * 15))} mins`;

  // return (
  //   <div className="bg-[#FCFAF7] min-h-screen w-full flex flex-col justify-between">
  //     <div>
  //       {/* Header */}
  //       {/* <Header /> */}

  //       {/* Main Container */}
  //       <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
  //         {/* Back Navigation Link */}
  //         <div>
  //           <Link
  //             href="/wisdom-quiz/books"
  //             className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A2316] hover:text-[#2B211C] transition-colors"
  //           >
  //             <ArrowLeft className="w-4 h-4" />
  //             <span>Back to All Books</span>
  //           </Link>
  //         </div>

  //         {/* Hero Banner Card */}
  //         <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(90deg,#1F1209_0%,#3B2412_20%,#5B3219_45%,#5A3A1C_70%,#5A3A1C_100%)] p-6 md:p-10 shadow-lg text-white">
  //           <div className="flex flex-col md:flex-row items-center md:items-start gap-8 z-10 relative">
  //             {/* Book Cover Image */}
  //             <div className="shrink-0 w-48 md:w-56 aspect-[3/4] relative shadow-2xl rounded-xl overflow-hidden border border-white/10 bg-[#FCFAF7]/10">
  //               <Image
  //                 src={book.image}
  //                 alt={book.title}
  //                 fill
  //                 sizes="(max-width: 768px) 192px, 224px"
  //                 className="object-cover"
  //                 priority
  //               />
  //             </div>

  //             {/* Book Details */}
  //             <div className="flex-1 space-y-4 text-center md:text-left">
  //               <span className="inline-block border border-white/20 bg-white/10 backdrop-blur-xs rounded-full px-4 py-1 text-xs font-medium text-amber-200">
  //                 Spiritual Literature
  //               </span>

  //               <div>
  //                 <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold leading-tight">
  //                   {book.title}
  //                 </h1>
  //                 <p className="text-sm sm:text-base text-amber-200/90 font-medium mt-1">
  //                   — {book.author}
  //                 </p>
  //               </div>

  //               <p className="text-white/80 font-light text-sm sm:text-base leading-relaxed max-w-2xl line-clamp-4">
  //                 {book.description}
  //               </p>

  //               {/* Stats Bar */}
  //               <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 pt-2 text-sm text-amber-100">
  //                 {totalQuestions > 0 && (
  //                   <div className="flex items-center gap-2">
  //                     <CircleHelp className="w-4 h-4 text-[#F6B73C]" />
  //                     <span>{totalQuestions} Questions</span>
  //                   </div>
  //                 )}
  //                 <div className="flex items-center gap-2">
  //                   <BookOpen className="w-4 h-4 text-[#F6B73C]" />
  //                   <span>{book.chapters.length} Chapters</span>
  //                 </div>
  //                 <div className="flex items-center gap-2">
  //                   <Clock className="w-4 h-4 text-[#F6B73C]" />
  //                   <span>{estimatedReadTime}</span>
  //                 </div>
  //               </div>

  //               {/* Action Buttons */}
  //               <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-4">
  //                 {book.chapters.length > 0 && (
  //                   <Link
  //                     href={`/wisdom-quiz/books/${book._id}/chapters/${book.chapters[0]._id}`}
  //                     className="bg-[#F6B73C] text-[#2B211C] hover:bg-[#F6B73C]/90 font-semibold px-6 py-2.5 rounded-lg transition-colors shadow-sm text-sm"
  //                   >
  //                     Start Quiz
  //                   </Link>
  //                 )}

  //                 <button
  //                   type="button"
  //                   onClick={toggleBookmark}
  //                   className={`flex items-center gap-2 border px-5 py-2.5 rounded-lg font-medium text-sm transition-colors cursor-pointer ${
  //                     isBookmarked
  //                       ? "bg-white/20 border-white text-white"
  //                       : "border-white/30 hover:border-white text-white"
  //                   }`}
  //                 >
  //                   {isBookmarked ? (
  //                     <>
  //                       <BookmarkCheck className="w-4 h-4 text-[#F6B73C]" />
  //                       <span>Bookmarked</span>
  //                     </>
  //                   ) : (
  //                     <>
  //                       <Bookmark className="w-4 h-4" />
  //                       <span>Bookmark</span>
  //                     </>
  //                   )}
  //                 </button>
  //               </div>
  //             </div>
  //           </div>
  //         </div>

  //         {/* Info Grid Section */}
  //         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
  //           {/* About Book Card */}
  //           <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-[#ECE6DD] shadow-xs space-y-3">
  //             <div className="flex items-center gap-2.5 text-[#2B211C]">
  //               <BookOpen className="w-5 h-5 text-[#F6B73C]" />
  //               <h2 className="text-lg font-bold">About the Book</h2>
  //             </div>
  //             <p className="text-[#55473F] text-sm leading-relaxed">
  //               {book.description}
  //             </p>
  //           </div>

  //           {/* Progress Card */}
  //           <div className="bg-white p-6 rounded-2xl border border-[#ECE6DD] shadow-xs space-y-3">
  //             <h2 className="text-lg font-bold text-[#2B211C]">
  //               Your Progress
  //             </h2>
  //             <div className="space-y-2">
  //               <div className="flex justify-between text-xs font-semibold text-[#55473F]">
  //                 <span>Completed</span>
  //                 <span>0 / {book.chapters.length} Chapters</span>
  //               </div>
  //               <div className="w-full bg-[#ECE6DD] h-2 rounded-full overflow-hidden">
  //                 <div className="bg-[#F6B73C] h-full w-0 transition-all duration-300" />
  //               </div>
  //               <p className="text-xs text-[#8E8077] pt-1">
  //                 Start reading and taking quizzes to track your overall
  //                 progress!
  //               </p>
  //             </div>
  //           </div>
  //         </div>

  //         {/* Chapters Section */}
  //         <div className="bg-white p-6 rounded-2xl border border-[#ECE6DD] shadow-xs space-y-6">
  //           <div className="flex items-center justify-between">
  //             <h2 className="text-xl font-bold text-[#2B211C]">Chapters</h2>
  //             <span className="text-xs font-medium text-[#8E8077]">
  //               {book.chapters.length} Total Chapters
  //             </span>
  //           </div>

  //           {book.chapters.length === 0 ? (
  //             <p className="text-sm text-[#8E8077]">
  //               No chapters available for this book yet.
  //             </p>
  //           ) : (
  //             <div className="space-y-3">
  //               {book.chapters.map((chapter) => (
  //                 <div
  //                   key={chapter._id}
  //                   className="flex items-center justify-between p-4 rounded-xl border border-[#ECE6DD]/70 hover:border-[#F6B73C] hover:bg-[#FFFBF5] transition-all group"
  //                 >
  //                   <span className="text-sm font-medium text-[#2B211C] group-hover:text-[#4A2316]">
  //                     <span className="mr-2 text-[#8E8077]">
  //                       {chapter.number}.
  //                     </span>
  //                     {chapter.title}
  //                   </span>

  //                   <Link
  //                     href={`/wisdom-quiz/books/${book._id}/chapters/${chapter._id}`}
  //                     className="flex items-center gap-1 text-xs font-semibold bg-[#F8F4EE] hover:bg-[#F6B73C] text-[#2B211C] px-3.5 py-2 rounded-lg transition-colors shrink-0 ml-4"
  //                   >
  //                     Start Quiz
  //                     <ChevronRight className="w-3.5 h-3.5" />
  //                   </Link>
  //                 </div>
  //               ))}
  //             </div>
  //           )}
  //         </div>
  //       </main>
  //     </div>

  //     {/* Footer */}
  //     <footer className="bg-[#FCFAF7] border-t border-[#ECE6DD] text-center text-xs text-[#B4A89F] py-3 mt-8">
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
          <div>
            {/* Header */}
            {/* <Header /> */}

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
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-4">
                      {book.chapters.length > 0 && (
                        <Link
                          href={`/wisdom-quiz/books/${book._id}/chapters/${book.chapters[0]._id}`}
                          className="bg-[#F6B73C] text-[#2B211C] hover:bg-[#F6B73C]/90 font-semibold px-6 py-2.5 rounded-lg transition-colors shadow-sm text-sm"
                        >
                          Start Quiz
                        </Link>
                      )}

                      <button
                        type="button"
                        onClick={toggleBookmark}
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
                  <div className="flex items-center gap-2.5 text-[#2B211C]">
                    <BookOpen className="w-5 h-5 text-[#F6B73C]" />
                    <h2 className="text-lg font-bold">About the Book</h2>
                  </div>
                  <p className="text-[#55473F] text-sm leading-relaxed">
                    {book.description}
                  </p>
                </div>

                {/* Progress Card */}
                <div className="bg-white p-6 rounded-2xl border border-[#ECE6DD] shadow-xs space-y-3">
                  <h2 className="text-lg font-bold text-[#2B211C]">
                    Your Progress
                  </h2>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-semibold text-[#55473F]">
                      <span>Completed</span>
                      <span>0 / {book.chapters.length} Chapters</span>
                    </div>
                    <div className="w-full bg-[#ECE6DD] h-2 rounded-full overflow-hidden">
                      <div className="bg-[#F6B73C] h-full w-0 transition-all duration-300" />
                    </div>
                    <p className="text-xs text-[#8E8077] pt-1">
                      Start reading and taking quizzes to track your overall
                      progress!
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
                    {book.chapters.map((chapter) => (
                      <div
                        key={chapter._id}
                        className="flex items-center justify-between p-4 rounded-xl border border-[#ECE6DD]/70 hover:border-[#F6B73C] hover:bg-[#FFFBF5] transition-all group"
                      >
                        <span className="text-sm font-medium text-[#2B211C] group-hover:text-[#4A2316]">
                          <span className="mr-2 text-[#8E8077]">
                            {chapter.number}.
                          </span>
                          {chapter.title}
                        </span>

                        <Link
                          href={`/wisdom-quiz/books/${book._id}/chapters/${chapter._id}`}
                          className="flex items-center gap-1 text-xs font-semibold bg-[#F8F4EE] hover:bg-[#F6B73C] text-[#2B211C] px-3.5 py-2 rounded-lg transition-colors shrink-0 ml-4"
                        >
                          Start Quiz
                          <ChevronRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    ))}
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
