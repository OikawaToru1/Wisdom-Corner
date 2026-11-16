"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  X,
  BookOpen,
  ChevronRight,
  ChevronDown,
  LogOut,
  User as UserIcon,
} from "lucide-react";
import { searchBooks, SearchableBook } from "@/lib/searchBook";
import { useAuth } from "@/lib/context/AuthContext";

export default function Header() {
  const router = useRouter();
  const {
    user,
    loading: authLoading,
    displayName,
    avatarUrl,
    logout,
  } = useAuth();

  const searchContainerRef = useRef<HTMLDivElement>(null);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  // Search state
  const [query, setQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [books, setBooks] = useState<SearchableBook[]>([]);
  const [booksLoading, setBooksLoading] = useState(false);
  const [hasFetchedBooks, setHasFetchedBooks] = useState(false);

  // Profile dropdown state
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const ensureBooksLoaded = async () => {
    if (hasFetchedBooks || booksLoading) return;
    try {
      setBooksLoading(true);
      // Make sure this matches your working books endpoint URL
      const res = await fetch("/api/books/all");
      const contentType = res.headers.get("content-type") ?? "";
      if (!res.ok || !contentType.includes("application/json")) return;

      const json = await res.json();
      const list = Array.isArray(json)
        ? json
        : Array.isArray(json.data)
          ? json.data
          : Array.isArray(json.books)
            ? json.books
            : Array.isArray(json.data?.books)
              ? json.data.books
              : [];

      setBooks(list);
      setHasFetchedBooks(true);
    } catch (err) {
      console.error("Search fetch failed:", err);
    } finally {
      setBooksLoading(false);
    }
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(target)
      ) {
        setIsSearchOpen(false);
      }
      if (profileMenuRef.current && !profileMenuRef.current.contains(target)) {
        setIsProfileOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsSearchOpen(false);
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const trimmedQuery = query.trim();

  const matches = useMemo(
    () => (trimmedQuery ? searchBooks(books, trimmedQuery) : []),
    [books, trimmedQuery],
  );

  const recommended = useMemo(() => books.slice(0, 3), [books]);

  const handleSelectBook = (bookId: string) => {
    setIsSearchOpen(false);
    setQuery("");
    router.push(`/wisdom-quiz/books/${bookId}`);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearchOpen(true);
    ensureBooksLoaded();
    if (matches.length === 1) {
      handleSelectBook(matches[0]._id);
    }
  };

  return (
    <header className="w-full border-b border-[#ECE6DD] bg-white px-4 sm:px-6 lg:px-8 py-3">
      {/* 3-Column Grid: Left (Logo), Center (Search), Right (Auth / Profile) */}
      <div className="grid grid-cols-3 items-center w-full">
        {/* Left: Logo & Brand Name */}
        <div className="justify-self-start">
          <Link
            href="/wisdom-quiz"
            className="flex items-center gap-2 select-none cursor-pointer focus:outline-none"
          >
            <Image
              src="/favicon.ico"
              alt="Wisdom Quiz Logo"
              width={40}
              height={40}
              className="rounded-full object-cover"
            />
            <span className="text-lg sm:text-xl font-bold text-[#2B211C] hidden sm:inline-block">
              Wisdom Quiz
            </span>
          </Link>
        </div>

        {/* Center: Responsive Search Bar + Live Dropdown */}
        <div
          ref={searchContainerRef}
          className="relative justify-self-center w-full max-w-xs sm:max-w-sm md:max-w-md px-2"
        >
          <form
            onSubmit={handleFormSubmit}
            className="flex items-center w-full"
          >
            <div className="relative flex-1">
              <input
                type="text"
                value={query}
                onFocus={() => {
                  setIsSearchOpen(true);
                  ensureBooksLoaded();
                }}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (!isSearchOpen) setIsSearchOpen(true);
                  ensureBooksLoaded();
                }}
                className="w-full rounded-l-md px-3 pr-8 h-9 sm:h-10 bg-white border border-[#ECE6DD] placeholder-[#B4A89F] text-[#2B211C] text-sm focus:outline-none focus:border-[#F6B73C] transition-colors"
                placeholder="Search books..."
                aria-label="Search books"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[#8E8077] hover:text-[#2B211C] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="submit"
              className="h-9 sm:h-10 bg-[#F6B73C] text-[#2B211C] text-sm font-medium hover:bg-[#F6B73C]/80 px-3 sm:px-4 rounded-r-md border border-l-0 border-[#F6B73C] transition-colors cursor-pointer shrink-0"
            >
              Search
            </button>
          </form>

          {/* Search Results Popover */}
          {isSearchOpen && (
            <div className="absolute left-2 right-2 mt-2 bg-white rounded-2xl border border-[#ECE6DD] shadow-lg overflow-hidden z-50">
              {booksLoading && !hasFetchedBooks ? (
                <p className="p-4 text-xs text-[#8E8077] text-center">
                  Searching books...
                </p>
              ) : trimmedQuery.length > 0 ? (
                matches.length > 0 ? (
                  <div className="p-2 space-y-1 max-h-80 overflow-y-auto">
                    <p className="px-2.5 py-1 text-[11px] font-semibold text-[#8E8077]">
                      Matching Books ({matches.length})
                    </p>
                    {matches.map((book) => (
                      <button
                        key={book._id}
                        type="button"
                        onClick={() => handleSelectBook(book._id)}
                        className="w-full flex items-center justify-between gap-3 p-2 rounded-xl hover:bg-[#FFFBF5] text-left transition-colors group cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="relative w-9 h-12 rounded-md overflow-hidden border border-[#ECE6DD] bg-[#FCFAF7] shrink-0">
                            <Image
                              src={book.image || "/perfectQuestion.jpg"}
                              alt={book.title}
                              fill
                              sizes="36px"
                              className="object-contain p-0.5"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-bold text-[#2B211C] group-hover:text-[#4A2316] truncate">
                              {book.title}
                            </p>
                            <p className="text-[11px] text-[#8E8077] truncate">
                              {book.author}
                              {Array.isArray(book.chapters) &&
                                ` · ${book.chapters.length} Chapters`}
                            </p>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#8E8077] group-hover:text-[#4A2316] shrink-0" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="p-3.5 space-y-3">
                    <div className="rounded-xl border border-[#ECE6DD] bg-[#FCFAF7] p-3 text-center space-y-1">
                      <p className="text-xs sm:text-sm font-bold text-[#2B211C]">
                        &ldquo;{trimmedQuery}&rdquo; is not available at the
                        moment
                      </p>
                      <p className="text-xs text-[#8E8077]">
                        Coming soon. Meanwhile, check out these recommended
                        books:
                      </p>
                    </div>

                    {recommended.length > 0 && (
                      <div className="space-y-1">
                        <p className="px-1 text-[11px] font-semibold text-[#8E8077]">
                          Recommended Books
                        </p>
                        {recommended.map((book) => (
                          <button
                            key={book._id}
                            type="button"
                            onClick={() => handleSelectBook(book._id)}
                            className="w-full flex items-center justify-between gap-3 p-2 rounded-xl hover:bg-[#FFFBF5] text-left transition-colors group cursor-pointer"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="relative w-8 h-11 rounded-md overflow-hidden border border-[#ECE6DD] bg-[#FCFAF7] shrink-0">
                                <Image
                                  src={book.image || "/perfectQuestion.jpg"}
                                  alt={book.title}
                                  fill
                                  sizes="32px"
                                  className="object-contain p-0.5"
                                />
                              </div>
                              <div className="min-w-0">
                                <p className="text-xs font-bold text-[#2B211C] group-hover:text-[#4A2316] truncate">
                                  {book.title}
                                </p>
                                <p className="text-[11px] text-[#8E8077] truncate">
                                  {book.author}
                                </p>
                              </div>
                            </div>
                            <ChevronRight className="w-3.5 h-3.5 text-[#8E8077] shrink-0" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )
              ) : (
                recommended.length > 0 && (
                  <div className="p-2.5 space-y-1">
                    <div className="flex items-center justify-between px-2 py-1">
                      <span className="text-[11px] font-semibold text-[#8E8077] flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-[#F6B73C]" />
                        Recommended Books
                      </span>
                      <Link
                        href="/wisdom-quiz/books"
                        onClick={() => setIsSearchOpen(false)}
                        className="text-[11px] font-semibold text-[#4A2316] hover:underline"
                      >
                        View all
                      </Link>
                    </div>

                    {recommended.map((book) => (
                      <button
                        key={book._id}
                        type="button"
                        onClick={() => handleSelectBook(book._id)}
                        className="w-full flex items-center justify-between gap-3 p-2 rounded-xl hover:bg-[#FFFBF5] text-left transition-colors group cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="relative w-8 h-11 rounded-md overflow-hidden border border-[#ECE6DD] bg-[#FCFAF7] shrink-0">
                            <Image
                              src={book.image || "/perfectQuestion.jpg"}
                              alt={book.title}
                              fill
                              sizes="32px"
                              className="object-contain p-0.5"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-[#2B211C] group-hover:text-[#4A2316] truncate">
                              {book.title}
                            </p>
                            <p className="text-[11px] text-[#8E8077] truncate">
                              {book.author}
                            </p>
                          </div>
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-[#8E8077] shrink-0" />
                      </button>
                    ))}
                  </div>
                )
              )}
            </div>
          )}
        </div>

        {/* Right: User Profile Pill OR Login Button */}
        <div className="justify-self-end">
          {authLoading ? (
            <div className="h-9 w-24 rounded-lg bg-[#FCFAF7] border border-[#ECE6DD] animate-pulse" />
          ) : user ? (
            <div ref={profileMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setIsProfileOpen((prev) => !prev)}
                className="flex items-center gap-2 rounded-full border border-[#ECE6DD] bg-[#FCFAF7] hover:border-[#F6B73C] pl-1.5 pr-3 py-1 transition-colors cursor-pointer"
              >
                {avatarUrl ? (
                  <Image
                    src={avatarUrl}
                    alt={displayName}
                    width={30}
                    height={30}
                    className="w-7 h-7 rounded-full object-cover border border-[#ECE6DD]"
                  />
                ) : (
                  <span className="w-7 h-7 rounded-full bg-[#FFF1DD] border border-[#F6B73C]/40 text-[#4A2316] text-xs font-bold flex items-center justify-center uppercase">
                    {displayName.slice(0, 2)}
                  </span>
                )}

                <span className="text-xs sm:text-sm font-semibold text-[#2B211C] max-w-[110px] truncate hidden sm:inline">
                  {displayName}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-[#8E8077]" />
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl border border-[#ECE6DD] shadow-lg py-1.5 z-50">
                  <div className="px-3.5 py-2 border-b border-[#ECE6DD]/60">
                    <p className="text-xs font-bold text-[#2B211C] truncate">
                      {displayName}
                    </p>
                    <p className="text-[11px] text-[#8E8077] truncate">
                      {user.email}
                    </p>
                  </div>

                  <Link
                    href="/wisdom-quiz/my-progress"
                    onClick={() => setIsProfileOpen(false)}
                    className="flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#55473F] hover:bg-[#FFFBF5] hover:text-[#2B211C]"
                  >
                    <UserIcon className="w-3.5 h-3.5 text-[#F6B73C]" />
                    My Progress
                  </Link>

                  <button
                    type="button"
                    onClick={() => {
                      setIsProfileOpen(false);
                      logout();
                    }}
                    className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50/60 text-left cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              className="inline-block bg-[#4A2316] hover:bg-[#5D2E1D] text-white text-sm font-medium rounded-md px-4 sm:px-5 py-2 transition-colors cursor-pointer shadow-xs"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
