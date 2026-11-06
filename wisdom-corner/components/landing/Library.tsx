"use client";

import Link from "next/link";
import { useRef } from "react";
import BookCover from "./BookCover";
import { gsap, useGSAP, MOTION, TALL } from "./gsap";
import { ROUTES } from "./routes";

// Placeholder shelf — replace with the books actually in your catalogue.
// Bhagavad-gītā sits in the middle so it stays on top of the stack.
const BOOKS = [
  { title: "Śrī Īśopaniṣad", cloth: "#1f2a4d" },
  { title: "Perfect Questions, Perfect Answers", cloth: "#1e3a2c" },
  { title: "Bhagavad-gītā As It Is", cloth: "#5b1a17" },
  { title: "The Science of Self-Realization", cloth: "#3b1d36" },
  { title: "The Nectar of Instruction", cloth: "#123d40" },
];

const MID = (BOOKS.length - 1) / 2;

export default function Library() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      // On wider screens the closed stack fans open like a hand of palm-leaf folios.
      // Short screens (landscape phones) fan it as it scrolls past instead of pinning.
      mm.add({ desktop: "(min-width: 768px)", motion: MOTION, tall: TALL }, (ctx) => {
        if (!ctx.conditions?.desktop) return;
        const fan = q("[data-fan]")[0];
        const books = q("[data-book]");
        const spread = () => Math.min(240, (fan.clientWidth - books[0].offsetWidth) / (books.length - 1));
        const open = {
          x: (i: number) => (i - MID) * spread(),
          y: (i: number) => (i - MID) ** 2 * 12,
          rotation: (i: number) => (i - MID) * 6,
          scale: 1,
        };

        gsap.set(books, { xPercent: -50 });
        if (!ctx.conditions.motion) {
          gsap.set(books, open);
          return;
        }

        gsap.fromTo(
          books,
          { x: 0, y: 26, rotation: (i: number) => (i - MID) * 2.2, scale: 0.9 },
          {
            ...open,
            ease: "power2.inOut",
            scrollTrigger: ctx.conditions.tall
              ? {
                  trigger: q("[data-library-pin]")[0],
                  start: "top top",
                  end: "+=110%",
                  pin: true,
                  scrub: 0.6,
                  invalidateOnRefresh: true,
                }
              : { trigger: fan, start: "top 85%", end: "bottom 55%", scrub: 0.6, invalidateOnRefresh: true },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    // -mt-px: sections meet on fractional pixels; overlapping hides a hairline seam.
    <section
      ref={root}
      id="library"
      aria-labelledby="library-title"
      className="relative -mt-px overflow-x-clip bg-parchment text-ember"
    >
      <div data-library-pin className="mx-auto flex min-h-svh max-w-7xl flex-col items-center justify-center px-4 py-14 sm:px-8">
        <h2 id="library-title" className="text-center font-display text-4xl font-medium leading-[1.05] sm:text-5xl">
          Study the books themselves
        </h2>
        <p className="mt-4 max-w-lg text-pretty text-center text-lg text-ink-soft">
          Wisdom Quiz takes its questions straight from Srila Prabhupada’s books, chapter by chapter.
        </p>

        {/* small screens: a swipeable shelf whose edges fade to hint at more books */}
        <ul
          data-fan
          className="-mx-4 mt-12 flex w-[calc(100%+2rem)] snap-x snap-mandatory scroll-px-6 gap-5 overflow-x-auto px-6 pb-8 pt-2 [mask-image:linear-gradient(to_right,transparent,black_1.25rem,black_calc(100%-2.5rem),transparent)] [scrollbar-width:none] md:relative md:mx-0 md:block md:h-[20rem] md:w-full md:overflow-visible md:p-0 md:[mask-image:none] lg:h-[21rem]"
        >
          {BOOKS.map((book, i) => (
            <li
              key={book.title}
              data-book
              className="shrink-0 snap-center md:absolute md:left-1/2 md:top-0"
              style={{ zIndex: 10 - Math.abs(i - MID) }}
            >
              <Link
                href={ROUTES.quiz}
                className="group block rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon"
              >
                <BookCover
                  {...book}
                  className="w-40 transition duration-500 ease-out group-hover:-translate-y-3 group-hover:shadow-[0_34px_50px_-20px_rgba(43,33,28,0.65)] group-focus-visible:-translate-y-3 lg:w-44"
                />
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href={ROUTES.quiz}
          className="mt-6 rounded-full border border-ember/20 px-6 py-3 text-[15px] font-medium text-ember transition-colors hover:border-maroon hover:bg-maroon hover:text-parchment focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon md:mt-10"
        >
          See every book
        </Link>
      </div>
    </section>
  );
}
