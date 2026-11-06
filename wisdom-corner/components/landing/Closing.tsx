"use client";

import Link from "next/link";
import { useRef, type CSSProperties } from "react";
import LotusDiya from "./LotusDiya";
import { gsap, useGSAP, MOTION, REDUCED, TALL } from "./gsap";
import { ROUTES } from "./routes";

const DAY = { "--bg": "#f8f3ea", "--fg": "#2b211c", "--muted": "#6b5646" };
const DUSK_TEXT = { "--fg": "#f3e6cf", "--muted": "#d9bf9c" };
const EVENING = { "--bg": "#140d09", "--fg": "#eadbc0", "--muted": "#a8927a" };
const CHAPTERS = Array.from({ length: 18 }, (_, i) => i + 1);

export default function Closing() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const lamps = q("[data-chapter]");
      const mm = gsap.matchMedia();

      mm.add({ motion: MOTION, reduce: REDUCED, tall: TALL }, (ctx) => {
        if (ctx.conditions?.reduce) {
          gsap.set(root.current, EVENING);
          return;
        }

        // The section arrives in daylight, matching the library above, then pins.
        // While pinned the sky turns golden, maroon, then evening, the hour of the
        // lamp offering, and the eighteen chapters are lit, one after another.
        // Short screens (landscape phones) play the same story without pinning.
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: ctx.conditions?.tall
            ? { trigger: q("[data-closing-pin]")[0], start: "top top", end: "+=220%", pin: true, scrub: 0.5 }
            : { trigger: root.current, start: "top 60%", end: "bottom bottom", scrub: 0.5 },
        });
        tl.to(root.current, { "--bg": "#efc27a", "--muted": "#4f3a2c", duration: 1 })
          .to(root.current, { "--bg": "#5e2816", duration: 1.2 })
          .set(root.current, DUSK_TEXT, "<0.62")
          .to(root.current, { ...EVENING, duration: 1.2 });

        const lit = tl.duration() - 0.3;
        lamps.forEach((lamp, i) => {
          const at = lit + i * 0.3;
          tl.fromTo(
            lamp.querySelector("[data-flame]"),
            { scale: 0 },
            { scale: 1, transformOrigin: "50% 100%", duration: 0.5, ease: "back.out(2.4)" },
            at,
          )
            .fromTo(lamp.querySelector("[data-halo]"), { opacity: 0 }, { opacity: 1, duration: 0.6 }, at)
            .to(lamp.querySelector("[data-num]"), { color: "#f6b73c", duration: 0.3 }, at);
        });
        tl.fromTo(q("[data-row-glow]"), { opacity: 0 }, { opacity: 1, duration: lamps.length * 0.3 }, lit)
          .fromTo(
            q("[data-final-cta]"),
            { boxShadow: "0 0 0 1px rgba(255,230,168,0.2), 0 10px 30px -12px rgba(246,183,60,0)" },
            { boxShadow: "0 0 0 1px rgba(255,230,168,0.45), 0 14px 50px -8px rgba(246,183,60,0.75)", duration: 0.8 },
          );
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="begin"
      aria-labelledby="begin-title"
      className="relative isolate -mt-px overflow-x-clip bg-(--bg) text-(--fg)"
      style={DAY as CSSProperties}
    >
      <div data-closing-pin className="relative flex min-h-svh flex-col items-center justify-center px-4 py-20 text-center sm:px-8">
        <div
          data-row-glow
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[36rem] w-[72rem] max-w-[160vw] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(246,183,60,0.22),rgba(246,183,60,0.06)_55%,rgba(246,183,60,0))]"
        />

        <h2 id="begin-title" className="max-w-3xl font-display text-4xl font-medium leading-[1.05] text-balance sm:text-5xl md:text-6xl">
          Bhagavad-gītā has eighteen chapters.
        </h2>
        <p className="mt-4 text-lg text-(--muted) sm:text-xl">Light them one at a time.</p>

        <ol
          aria-label="The eighteen chapters of Bhagavad-gītā"
          className="mt-12 grid grid-cols-6 gap-x-3 gap-y-6 sm:mt-14 sm:grid-cols-9 sm:gap-x-5 xl:grid-cols-18 xl:gap-x-2.5"
        >
          {CHAPTERS.map((n) => (
            <li key={n} data-chapter className="flex flex-col items-center gap-1">
              <LotusDiya simple cssFlicker className="w-10 min-[380px]:w-11 sm:w-12" />
              <span data-num className="font-display text-sm text-(--muted)">
                <span className="sr-only">Chapter </span>
                {n}
              </span>
            </li>
          ))}
        </ol>

        <Link
          href={ROUTES.quiz}
          data-final-cta
          className="mt-12 rounded-full bg-saffron px-8 py-4 text-base font-semibold text-ember shadow-[0_0_0_1px_rgba(255,230,168,0.35),0_12px_40px_-10px_rgba(246,183,60,0.6)] transition-[translate,background-color] duration-300 hover:-translate-y-0.5 hover:bg-[#ffc554] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-flame sm:mt-14"
        >
          Begin with chapter one
        </Link>
      </div>
    </section>
  );
}
