"use client";

import React, { useRef } from "react";
import Banner from "./Banner";
import StreakBox from "./StreakBox";
import BookCard from "./BookCard";
import bookImage from "../../../public/perfectQuestion.jpg";

export default function Body() {
  const books = [
    {
      title: "Perfect Question Perfect Answer",
      description:
        "A beginner-friendly book that explains the philosophy of Krishna consciousness in a simple and easy-to-understand manner.",
      imageUrl: bookImage,
    },
    {
      title: "Perfect Question Perfect Answer",
      description:
        "A beginner-friendly book that explains the philosophy of Krishna consciousness in a simple and easy-to-understand manner.",
      imageUrl: bookImage,
    },
    {
      title: "Perfect Question Perfect Answer",
      description:
        "A beginner-friendly book that explains the philosophy of Krishna consciousness in a simple and easy-to-understand manner.",
      imageUrl: bookImage,
    },
    {
      title: "Perfect Question Perfect Answer",
      description:
        "A beginner-friendly book that explains the philosophy of Krishna consciousness in a simple and easy-to-understand manner.",
      imageUrl: bookImage,
    },
    {
      title: "Perfect Question Perfect Answer",
      description:
        "A beginner-friendly book that explains the philosophy of Krishna consciousness in a simple and easy-to-understand manner.",
      imageUrl: bookImage,
    },
  ];

  const currentBooksRef = useRef<HTMLDivElement>(null);
  const categoryBooksRef = useRef<HTMLDivElement>(null);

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

  return (
    <div className="w-full bg-[#FCFAF7]/35 min-h-screen flex flex-col justify-between">
      {/* Expanded container width to utilize screen space */}
      <div className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        {/* Banner & Streak Section - Stretches fluidly across the screen */}
        <div className="w-full flex flex-col lg:flex-row h-auto lg:h-64 gap-4 items-center justify-between">
          <Banner />
          <StreakBox />
        </div>

        {/* Current Books Section */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[#2B211C]">Current Books</h2>

          <div
            ref={currentBooksRef}
            className="flex gap-4 overflow-x-auto scrollbar-none pb-2 scroll-smooth"
          >
            {books.map((book, index) => (
              <div className="shrink-0 w-72 md:w-80" key={index}>
                <BookCard
                  title={book.title}
                  description={book.description}
                  imageUrl={book.imageUrl}
                />
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <button
              onClick={() => scrollSlider(currentBooksRef, "left")}
              className="px-3 py-1.5 text-sm font-medium border border-[#ECE6DD] bg-white text-[#2B211C] rounded-md hover:bg-[#ECE6DD]/50 transition-colors cursor-pointer"
            >
              Prev
            </button>
            <button
              onClick={() => scrollSlider(currentBooksRef, "right")}
              className="px-3 py-1.5 text-sm font-medium border border-[#ECE6DD] bg-white text-[#2B211C] rounded-md hover:bg-[#ECE6DD]/50 transition-colors cursor-pointer"
            >
              Next
            </button>
          </div>
        </section>

        {/* Browse by Category Section */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[#2B211C]">
            Browse by Category
          </h2>

          <div>
            <ul className="flex flex-wrap items-center gap-2">
              <li>
                <button className="px-4 py-1.5 border rounded-md bg-[#4A2316] text-white text-sm font-medium shadow-sm cursor-pointer">
                  All
                </button>
              </li>
              <li>
                <button className="px-4 py-1.5 border border-[#ECE6DD] bg-white text-[#2B211C] text-sm font-medium rounded-md hover:border-[#F6B73C] transition-colors cursor-pointer">
                  Beginner
                </button>
              </li>
              <li>
                <button className="px-4 py-1.5 border border-[#ECE6DD] bg-white text-[#2B211C] text-sm font-medium rounded-md hover:border-[#F6B73C] transition-colors cursor-pointer">
                  Intermediate
                </button>
              </li>
              <li>
                <button className="px-4 py-1.5 border border-[#ECE6DD] bg-white text-[#2B211C] text-sm font-medium rounded-md hover:border-[#F6B73C] transition-colors cursor-pointer">
                  Advanced
                </button>
              </li>
            </ul>
          </div>

          <div
            ref={categoryBooksRef}
            className="flex gap-4 overflow-x-auto scrollbar-none pb-2 scroll-smooth"
          >
            {books.map((book, index) => (
              <div className="shrink-0 w-72 md:w-80" key={index}>
                <BookCard
                  title={book.title}
                  description={book.description}
                  imageUrl={book.imageUrl}
                />
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <button
              onClick={() => scrollSlider(categoryBooksRef, "left")}
              className="px-3 py-1.5 text-sm font-medium border border-[#ECE6DD] bg-white text-[#2B211C] rounded-md hover:bg-[#ECE6DD]/50 transition-colors cursor-pointer"
            >
              Prev
            </button>
            <button
              onClick={() => scrollSlider(categoryBooksRef, "right")}
              className="px-3 py-1.5 text-sm font-medium border border-[#ECE6DD] bg-white text-[#2B211C] rounded-md hover:bg-[#ECE6DD]/50 transition-colors cursor-pointer"
            >
              Next
            </button>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-[#FCFAF7] border-t border-[#ECE6DD] text-center text-xs text-[#B4A89F] py-3 mt-8">
        &copy; {new Date().getFullYear()} Wisdom Corner. All rights reserved.
      </footer>
    </div>
  );
}
