"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import LotusDiya from "./LotusDiya";
import Embers from "./Embers";
import { gsap, useGSAP, SplitText, MOTION, REDUCED } from "./gsap";
import { PRACTICE_LINKS, ROUTES } from "./routes";

// Bhagavad-gītā 10.11, second line: "…with the shining lamp of knowledge"
const VERSE = "नाशयाम्यात्मभावस्थो ज्ञानदीपेन भास्वता";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const lamp = useRef<HTMLDivElement>(null);
  const header = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // The small-screen menu closes on Escape or a tap anywhere outside it.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const onTap = (e: PointerEvent) => !header.current?.contains(e.target as Node) && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onTap);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onTap);
    };
  }, [menuOpen]);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      gsap.set(q("[data-reveal]"), { visibility: "visible" });

      const mm = gsap.matchMedia();
      mm.add({ motion: MOTION, reduce: REDUCED }, (ctx) => {
        if (ctx.conditions?.reduce) return;

        // 1. The lamp draws itself, the flame catches, and light pushes back the dark.
        const split = SplitText.create(q("[data-title]"), { type: "words,chars" });
        const tl = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.25 });

        tl.from(q("[data-lamp] [data-draw]"), {
          drawSVG: "50% 50%",
          duration: 1.5,
          ease: "power2.inOut",
          stagger: 0.04,
        })
          .from(q("[data-lamp] [data-fill]"), { opacity: 0, duration: 1.2, ease: "sine.out" }, "-=0.9")
          .addLabel("ignite", "-=0.4")
          .from(
            q("[data-lamp] [data-flame]"),
            { scale: 0, transformOrigin: "50% 100%", duration: 1.1, ease: "back.out(2.2)" },
            "ignite",
          )
          .from(
            q("[data-lamp] [data-halo]"),
            { opacity: 0, scale: 0.3, transformOrigin: "50% 50%", duration: 1.6 },
            "ignite",
          )
          .from(q("[data-glow]"), { opacity: 0, scale: 0.05, duration: 3.4, ease: "expo.out" }, "ignite+=0.1")
          .from(q("[data-embers]"), { opacity: 0, duration: 2.4, ease: "sine.inOut" }, "ignite+=0.4")
          .from(q("[data-verse]"), { opacity: 0, y: 10, filter: "blur(6px)", duration: 1.6 }, "ignite+=0.5")
          // the name surfaces from the centre outward, as the light reaches it
          .from(
            split.chars,
            {
              opacity: 0,
              yPercent: 30,
              filter: "blur(14px)",
              duration: 1.5,
              stagger: { each: 0.05, from: "center" },
            },
            "ignite+=0.75",
          )
          .add(() => split.revert())
          .from(q("[data-lit]"), { opacity: 0, duration: 2.2, ease: "sine.inOut" })
          .fromTo(
            q("[data-sub], [data-cta] > *"),
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 1.1, stagger: 0.12, clearProps: "transform" },
            "ignite+=1.7",
          )
          .from(q("[data-nav]"), { opacity: 0, y: -10, duration: 1.2 }, "ignite+=2")
          .from(q("[data-caption]"), { opacity: 0, duration: 1.6, ease: "sine.out" }, "ignite+=2.2");

        // 2. A living flame: its shape sways, and its brightness (--flame) breathes
        //    through the glow and the light on the title. Paused while off-screen.
        const whileVisible = {
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          toggleActions: "play pause resume pause",
        };
        gsap.to(q("[data-lamp] [data-flame-shape]"), {
          scaleY: "random(0.92, 1.07)",
          scaleX: "random(0.95, 1.04)",
          skewX: "random(-3, 3)",
          transformOrigin: "50% 100%",
          duration: 0.5,
          ease: "sine.inOut",
          repeat: -1,
          repeatRefresh: true,
          scrollTrigger: whileVisible,
        });
        gsap.to(root.current, {
          "--flame": "random(0.8, 1)",
          duration: 0.4,
          ease: "sine.inOut",
          repeat: -1,
          repeatRefresh: true,
          scrollTrigger: whileVisible,
        });

        // 3. On scroll the words lift away while the light keeps growing.
        gsap
          .timeline({
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
          })
          .to(q("[data-hero-scroll]"), { yPercent: -16, opacity: 0, ease: "none" }, 0)
          .to(q("[data-glow-scroll]"), { scale: 1.4, ease: "none" }, 0);

        return () => split.revert();
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-night"
      style={{ "--flame": 1 } as CSSProperties}
    >
      <noscript>
        <style>{"[data-reveal]{visibility:visible!important}"}</style>
      </noscript>

      <div aria-hidden="true" className="grain pointer-events-none absolute inset-0 -z-10 opacity-[0.06]" />
      <div data-embers className="pointer-events-none absolute inset-0 -z-10">
        <Embers source={lamp} className="size-full" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-28 bg-gradient-to-b from-transparent to-night"
      />

      <header
        ref={header}
        data-nav
        data-reveal
        className="invisible relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-4 pt-5 sm:px-8 sm:pt-7"
      >
        <Link
          href="/"
          className="flex items-center gap-2 rounded-md font-display text-lg font-medium text-lamplit focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron"
        >
          <FlameMark />
          Wisdom Corner
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-6 text-[15px]">
          <ul className="hidden items-center gap-6 md:flex">
            {PRACTICE_LINKS.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="rounded-sm text-dusk transition-colors hover:text-lamplit focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={ROUTES.login}
            className="hidden rounded-full border border-lamplit/25 px-4 py-1.5 text-lamplit transition-colors hover:border-saffron/70 hover:text-flame focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron md:inline-block"
          >
            Log in
          </Link>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="grid size-11 place-items-center rounded-full border border-lamplit/20 text-lamplit transition-colors hover:border-saffron/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron md:hidden"
          >
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className="relative block h-2.5 w-4">
              <span
                className={`absolute left-0 top-0 h-px w-4 bg-current transition-transform duration-300 ${menuOpen ? "translate-y-[5px] rotate-45" : ""}`}
              />
              <span
                className={`absolute bottom-0 left-0 h-px w-4 bg-current transition-transform duration-300 ${menuOpen ? "-translate-y-[4px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </nav>

        <div
          id="site-menu"
          className={`absolute inset-x-4 top-full mt-3 rounded-2xl border border-lamplit/10 bg-[#1f1510]/95 p-2 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md transition-[opacity,translate,visibility] duration-300 sm:inset-x-8 md:hidden ${
            menuOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
          }`}
        >
          <ul>
            {[...PRACTICE_LINKS, { label: "Log in", href: ROUTES.login }].map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-4 py-3.5 font-display text-xl text-lamplit transition-colors hover:bg-lamplit/5 hover:text-flame focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-saffron"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div data-hero-scroll className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 pt-6 text-center sm:pt-8">
        <div data-reveal className="invisible flex flex-col items-center">
          <p data-verse lang="sa" className="font-display text-lg text-saffron/85 sm:text-xl md:text-[1.4rem]">
            {VERSE}
          </p>

          <h1
            id="hero-title"
            className="mt-3 grid font-display text-[clamp(3.25rem,min(11.5vw,17svh),9.5rem)] font-medium leading-[0.92] tracking-[-0.015em] text-balance"
          >
            <span data-title className="[grid-area:1/1] text-[#d4bd98]">
              Wisdom Corner
            </span>
            {/* the flame's light falling on the letters, from below */}
            <span data-lit aria-hidden="true" className="pointer-events-none [grid-area:1/1]">
              <span
                className="bg-[radial-gradient(55%_120%_at_50%_118%,#fff6dd_0%,#ffd98a_30%,rgba(246,183,60,0.5)_55%,rgba(246,183,60,0)_80%)] bg-clip-text text-transparent"
                style={{ opacity: "var(--flame)" }}
              >
                Wisdom Corner
              </span>
            </span>
          </h1>

          <p data-sub className="mt-6 max-w-[40rem] text-pretty text-[17px] leading-relaxed text-dusk sm:text-lg">
            A quiet corner for spiritual seekers. Chant your daily rounds, learn a new śloka each morning, and test your
            understanding of Srila Prabhupada’s books.
          </p>

          <div data-cta className="mt-9 flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
            <a
              href="#practices"
              className="rounded-full bg-saffron px-7 py-3.5 text-[15px] font-semibold text-ember shadow-[0_0_0_1px_rgba(255,230,168,0.35),0_12px_40px_-10px_rgba(246,183,60,0.6)] transition-[translate,background-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-[#ffc554] hover:shadow-[0_0_0_1px_rgba(255,230,168,0.6),0_16px_50px_-8px_rgba(246,183,60,0.8)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-flame"
            >
              Start your journey
            </a>
            <Link
              href={ROUTES.quiz}
              className="rounded-full px-5 py-3.5 text-[15px] text-lamplit/90 underline decoration-lamplit/25 underline-offset-[6px] transition-colors hover:text-flame hover:decoration-saffron focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron"
            >
              Take a quiz
            </Link>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center px-4 pb-7 pt-6 sm:pb-9">
        <div ref={lamp} data-lamp data-reveal className="invisible relative w-[118px] sm:w-[140px]">
          {/* the lamp's light: position → scroll growth → intro bloom → flicker */}
          <div className="pointer-events-none absolute left-1/2 top-[34%] -z-10 size-[190vmax] -translate-x-1/2 -translate-y-1/2">
            <div data-glow-scroll className="size-full">
              <div data-glow className="size-full">
                <div
                  className="size-full rounded-full bg-[radial-gradient(closest-side,rgba(255,214,140,0.38),rgba(246,183,60,0.2)_13%,rgba(150,70,25,0.15)_34%,rgba(20,13,9,0)_72%)]"
                  style={{ opacity: "var(--flame)" }}
                />
              </div>
            </div>
          </div>
          <LotusDiya className="relative block w-full" />
        </div>

        <figure data-caption data-reveal className="invisible mt-1 max-w-[26rem] text-center">
          <blockquote className="font-display text-[15px] leading-snug text-lamplit/80">
            “To show them special mercy, I, dwelling in their hearts, destroy with the shining lamp of knowledge the
            darkness born of ignorance.”
          </blockquote>
          <figcaption className="mt-2 text-[13px] text-dusk">Bhagavad-gītā As It Is 10.11</figcaption>
        </figure>
      </div>
    </section>
  );
}

function FlameMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
      <path
        d="M12 2.5c1.6 3 4 5 3.6 8.4-.3 2.2-1.7 3.6-3.6 3.6s-3.3-1.4-3.6-3.6C8 7.5 10.4 5.5 12 2.5Z"
        fill="#F6B73C"
      />
      <path
        d="M4 15.5c2 3.3 4.8 5 8 5s6-1.7 8-5"
        fill="none"
        stroke="#F6B73C"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
