"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full border-b border-[#ECE6DD] bg-white px-4 sm:px-6 lg:px-8 py-3">
      {/* 3-Column Grid: Left (Logo), Center (Search), Right (Login) */}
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

        {/* Center: Responsive Search Bar */}
        <div className="justify-self-center w-full max-w-xs sm:max-w-sm md:max-w-md px-2">
          <div className="flex items-center w-full">
            <input
              type="text"
              className="w-full rounded-l-md px-3 h-9 sm:h-10 bg-white border border-[#ECE6DD] placeholder-[#B4A89F] text-[#2B211C] text-sm focus:outline-none focus:border-[#F6B73C] transition-colors"
              placeholder="Search..."
            />
            <button
              type="button"
              className="h-9 sm:h-10 bg-[#F6B73C] text-[#2B211C] text-sm font-medium hover:bg-[#F6B73C]/80 px-3 sm:px-4 rounded-r-md border border-l-0 border-[#F6B73C] transition-colors cursor-pointer shrink-0"
            >
              Search
            </button>
          </div>
        </div>

        {/* Right: Login Button */}
        <div className="justify-self-end">
          <button
            type="button"
            className="bg-[#4A2316] hover:bg-[#5D2E1D] text-white text-sm font-medium rounded-md px-4 sm:px-5 py-2 transition-colors cursor-pointer shadow-xs"
          >
            <Link href="/login">Login</Link>
          </button>
        </div>
      </div>
    </header>
  );
}
