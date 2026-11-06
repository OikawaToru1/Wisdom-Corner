"use client";

import Link from "next/link";
import { Fragment, useRef, useState, type CSSProperties } from "react";
import { gsap, useGSAP, ScrollTrigger, MOTION, REDUCED } from "./gsap";
import { ROUTES } from "./routes";

// The section's sky follows a devotee's day: japa before dawn, a verse in the
// morning, study through the day.
const NIGHT = { "--bg": "#140d09", "--fg": "#eadbc0", "--muted": "#a8927a", "--line": "rgba(234,219,192,0.16)" };
const DAWN = { "--bg": "#3a1f14", "--fg": "#f3e6cf", "--muted": "#cdb396", "--line": "rgba(243,230,207,0.2)" };
const LIGHT_TEXT = { "--fg": "#2b211c", "--muted": "#5c4434", "--line": "rgba(43,33,28,0.16)" };
const SUNRISE = "#efc27a";
const DAY = { "--bg": "#f8f3ea", "--fg": "#2b211c", "--muted": "#6b5646", "--line": "rgba(43,33,28,0.14)" };

const PRACTICES = [
  {
    name: "Japa Counter",
    Icon: MoonIcon,
    body: "Chant your rounds in the quiet hours before dawn. Tap once for each mantra, and the counter keeps track of every bead and every round.",
    href: ROUTES.japa,
    action: "Open the japa counter",
    Vignette: JapaCard,
  },
  {
    name: "Sloka Center",
    Icon: SunriseIcon,
    body: "Begin the morning with a new verse. Read it in Sanskrit with its transliteration and meaning, and return to it until you know it by heart.",
    href: ROUTES.slokas,
    action: "Read today’s śloka",
    Vignette: SlokaCard,
  },
  {
    name: "Wisdom Quiz",
    Icon: SunIcon,
    body: "After reading, see what has stayed with you. Short quizzes follow each chapter of Srila Prabhupada’s books, and a daily streak keeps you coming back.",
    href: ROUTES.quiz,
    action: "Take a quiz",
    Vignette: QuizCard,
  },
];

export default function Practices() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const steps = q("[data-step]");
      const quiz = buildQuiz(q("[data-vignette='quiz']")[0]);

      const mm = gsap.matchMedia();
      mm.add({ motion: MOTION, reduce: REDUCED }, (ctx) => {
        if (ctx.conditions?.reduce) {
          gsap.set(root.current, DAY);
          quiz.progress(1);
          return;
        }

        // Night gives way to a maroon dawn, a golden sunrise, then the parchment
        // daylight of the app. Text flips from light to dark mid-sunrise, where
        // both read equally well, rather than fading through an unreadable grey.
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: steps[1],
              start: "top 85%",
              endTrigger: steps[2],
              end: "top 50%",
              scrub: true,
            },
          })
          .fromTo(root.current, NIGHT, DAWN)
          .to(root.current, { "--bg": SUNRISE, duration: 1.2 }, ">0.6")
          .set(root.current, LIGHT_TEXT, "<0.62")
          .to(root.current, { "--bg": DAY["--bg"], "--muted": DAY["--muted"], duration: 1 });

        // A golden thread carries the light down through the day.
        const list = q("[data-steps]")[0];
        const scrub = { trigger: list, start: "top 60%", end: "bottom 60%", scrub: 0.4 };
        gsap.fromTo(q("[data-thread]"), { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: scrub });
        gsap.fromTo(
          q("[data-thread-tip]"),
          { y: 0 },
          {
            y: () => q("[data-track]")[0].offsetHeight,
            ease: "none",
            scrollTrigger: { ...scrub, invalidateOnRefresh: true },
          },
        );

        steps.forEach((step) => {
          gsap.to(step.querySelector("[data-node]"), {
            backgroundColor: "#f6b73c",
            borderColor: "#f6b73c",
            color: "#2b211c",
            boxShadow: "0 0 0 6px rgba(246,183,60,0.16), 0 0 26px rgba(246,183,60,0.6)",
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: { trigger: step, start: "top 60%", toggleActions: "play none none reverse" },
          });
        });

        ScrollTrigger.create({ trigger: steps[2], start: "top 55%", once: true, onEnter: () => quiz.play() });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="practices"
      aria-labelledby="practices-title"
      className="relative bg-(--bg) text-(--fg)"
      style={NIGHT as CSSProperties}
    >
      <div className="mx-auto max-w-6xl px-4 pb-32 pt-24 sm:px-8 sm:pb-40 sm:pt-32">
        <header className="max-w-xl pl-12 sm:pl-16">
          <h2 id="practices-title" className="font-display text-4xl font-medium leading-[1.05] text-balance sm:text-5xl">
            From before dawn to the light of day
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-(--muted)">
            Wisdom Corner keeps a seeker’s daily practice in one place: chanting, learning verses, and studying the
            books of Srila Prabhupada.
          </p>
        </header>

        <ol data-steps className="relative mt-20 sm:mt-28">
          <div data-track aria-hidden="true" className="absolute bottom-0 left-[13.5px] top-0 w-px bg-(--line)">
            <div data-thread className="absolute inset-0 origin-top bg-gradient-to-b from-saffron/30 to-saffron" />
            <div
              data-thread-tip
              className="absolute left-0 top-0 -ml-[3.5px] -mt-1 size-2 rounded-full bg-flame shadow-[0_0_14px_5px_rgba(246,183,60,0.55)]"
            />
          </div>

          {PRACTICES.map(({ name, Icon, body, href, action, Vignette }) => (
            <li
              key={name}
              data-step
              className="relative grid gap-10 pb-28 pl-12 last:pb-0 sm:pl-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] lg:items-start lg:gap-16 lg:pb-44"
            >
              <span
                data-node
                aria-hidden="true"
                className="absolute left-0 top-1 grid size-7 place-items-center rounded-full border border-(--line) bg-(--bg) text-(--muted)"
              >
                <Icon />
              </span>
              <div className="max-w-md">
                <h3 className="font-display text-[1.75rem] font-medium leading-tight sm:text-[2rem]">{name}</h3>
                <p className="mt-3 text-[17px] leading-relaxed text-(--muted)">{body}</p>
                <Link
                  href={href}
                  className="mt-5 inline-block rounded-sm font-medium underline decoration-saffron/60 decoration-2 underline-offset-[6px] transition-colors hover:decoration-saffron focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron"
                >
                  {action}
                </Link>
              </div>
              <Vignette />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- vignettes: small, working replicas of each practice ---------- */

const card =
  "w-full max-w-[26rem] rounded-2xl bg-[#fffdf8] p-5 text-ember ring-1 ring-[#2b211c]/[0.06] shadow-[0_30px_60px_-28px_rgba(10,6,4,0.55)] sm:p-6";

const BEADS = 108;
// One bead per mantra, threaded clockwise from the head bead at the bottom.
const MALA = Array.from({ length: BEADS }, (_, i) => {
  const a = Math.PI / 2 + ((i + 1) / (BEADS + 1)) * Math.PI * 2;
  return { x: +(100 + 80 * Math.cos(a)).toFixed(2), y: +(96 + 80 * Math.sin(a)).toFixed(2) };
});
const MANTRA = ["Hare Kṛṣṇa Hare Kṛṣṇa", "Kṛṣṇa Kṛṣṇa Hare Hare", "Hare Rāma Hare Rāma", "Rāma Rāma Hare Hare"];

function JapaCard() {
  const root = useRef<HTMLDivElement>(null);
  const demo = useRef<gsap.core.Tween | null>(null);
  const [{ beads, rounds }, setJapa] = useState({ beads: 0, rounds: 3 });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: MOTION, reduce: REDUCED }, (ctx) => {
        const proxy = { n: 0 };
        const count = () => setJapa((s) => ({ ...s, beads: Math.round(proxy.n) }));
        if (ctx.conditions?.reduce) {
          proxy.n = 27;
          count();
          return;
        }
        // When the mala comes into view, the first beads slip through on their own.
        ScrollTrigger.create({
          trigger: root.current,
          start: "top 75%",
          once: true,
          onEnter: () => {
            demo.current = gsap.to(proxy, { n: 27, duration: 2.6, ease: "power1.inOut", onUpdate: count });
          },
        });
      });
    },
    { scope: root },
  );

  const chant = () => {
    demo.current?.kill();
    navigator.vibrate?.(8);
    setJapa((s) => (s.beads + 1 >= BEADS ? { beads: 0, rounds: s.rounds + 1 } : { ...s, beads: s.beads + 1 }));
  };

  const last = beads > 0 ? MALA[beads - 1] : null;

  return (
    <div ref={root} className={`${card} @container`}>
      <div className="flex flex-col items-center gap-5 @[20rem]:flex-row">
        <button
          type="button"
          onClick={chant}
          className="relative size-40 shrink-0 touch-manipulation select-none rounded-full transition-transform duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron"
        >
          <span className="sr-only">Count one mantra</span>
          <svg viewBox="0 0 200 210" className="size-full overflow-visible" aria-hidden="true">
            <circle cx="100" cy="96" r="80" fill="none" stroke="#e6d8bf" strokeWidth="0.8" />
            {MALA.map((b, i) => (
              <circle
                key={i}
                cx={b.x}
                cy={b.y}
                r="2.4"
                fill={i < beads ? "#f6b73c" : "#dcc7a2"}
                className="transition-[fill] duration-300"
              />
            ))}
            {last && (
              <circle key={beads} cx={last.x} cy={last.y} r="6" fill="none" stroke="#f6b73c" strokeWidth="1.2" className="bead-pulse" />
            )}
            <circle cx="100" cy="178" r="5.5" fill="#c49a5e" />
            <path d="M100 184v16M97.5 185l-2 14M102.5 185l2 14" stroke="#c49a5e" strokeWidth="1" strokeLinecap="round" />
          </svg>
          <span className="absolute inset-x-0 top-[45.7%] flex -translate-y-1/2 flex-col items-center" aria-hidden="true">
            <span className="font-display text-4xl font-medium leading-none tabular-nums">{beads}</span>
            <span className="mt-1 text-xs text-ink-soft">of 108</span>
          </span>
        </button>

        <div className="text-center @[20rem]:text-left">
          <p className="text-sm font-medium" aria-live="polite">
            {beads} of 108, round {Math.min(rounds + 1, 16)} of 16
          </p>
          <p lang="sa-Latn" className="mt-3 font-display text-[15px] leading-relaxed text-maroon">
            {MANTRA.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
        </div>
      </div>
      <p className="mt-5 border-t border-hairline pt-3 text-center text-[13px] text-ink-soft">
        Tap the beads to count each mantra.
      </p>
    </div>
  );
}

const SLOKA = {
  source: "Bhagavad-gītā 2.13",
  devanagari: ["देहिनोऽस्मिन्यथा देहे कौमारं यौवनं जरा ।", "तथा देहान्तरप्राप्तिर्धीरस्तत्र न मुह्यति ॥"],
  roman: ["dehino ’smin yathā dehe kaumāraṁ yauvanaṁ jarā", "tathā dehāntara-prāptir dhīras tatra na muhyati"],
  meaning:
    "As the embodied soul continuously passes, in this body, from boyhood to youth to old age, the soul similarly passes into another body at death. A sober person is not bewildered by such a change.",
};

function SlokaCard() {
  const root = useRef<HTMLDivElement>(null);
  const demo = useRef<gsap.core.Timeline | null>(null);
  const [hidden, setHidden] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        // Once in view, the words fade to blanks and return, the way a verse is learnt.
        demo.current = gsap
          .timeline({ paused: true })
          .call(() => setHidden(true), [], 0.7)
          .call(() => setHidden(false), [], 3.2);
        ScrollTrigger.create({ trigger: root.current, start: "top 70%", once: true, onEnter: () => demo.current?.play() });
      });
    },
    { scope: root },
  );

  let word = 0;
  const words = (lines: string[]) =>
    lines.map((line) => (
      <span key={line} className="block">
        {line.split(" ").map((w, i) => (
          <Fragment key={i}>
            {i > 0 && " "}
            <span
              style={{ "--i": word++ } as CSSProperties}
              className="bg-[linear-gradient(#cdb48a,#cdb48a)] bg-[length:0%_1.5px] bg-bottom bg-no-repeat transition-[color,background-size] duration-300 [transition-delay:calc(var(--i)*35ms)] group-data-[hidden=true]:bg-[length:100%_1.5px] group-data-[hidden=true]:text-transparent motion-reduce:transition-none"
            >
              {w}
            </span>
          </Fragment>
        ))}
      </span>
    ));

  return (
    <div ref={root} className={card}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-[13px] text-ink-soft">
        <p>Today’s śloka</p>
        <p>{SLOKA.source}</p>
      </div>
      <div data-hidden={hidden} className="group mt-3">
        <p lang="sa" className="font-display text-[17px] leading-relaxed text-maroon">
          {words(SLOKA.devanagari)}
        </p>
        <p lang="sa-Latn" className="mt-2 font-display text-[15px] leading-relaxed">
          {words(SLOKA.roman)}
        </p>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">{SLOKA.meaning}</p>
      <button
        type="button"
        aria-pressed={hidden}
        onClick={() => {
          demo.current?.kill();
          setHidden((h) => !h);
        }}
        className="mt-4 rounded-full border border-hairline px-4 py-2 text-sm font-medium transition-colors hover:border-saffron hover:bg-[#fdf3dc] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron"
      >
        {hidden ? "Show the words" : "Recite from memory"}
      </button>
    </div>
  );
}

/** Paused timeline: hover, choose, confirm, then the streak grows. */
function buildQuiz(el: HTMLElement) {
  const q = gsap.utils.selector(el);
  const options = q("[data-option]");
  return gsap
    .timeline({ paused: true, defaults: { ease: "power2.out" } })
    .to(options[0], { backgroundColor: "#f6efe2", duration: 0.3 }, 0.3)
    .to(options[0], { backgroundColor: "rgba(255,255,255,0)", duration: 0.3 }, "+=0.35")
    .to(options[1], { backgroundColor: "#f6efe2", duration: 0.3 }, "<")
    .to(options[1], { backgroundColor: "#fdf0d2", borderColor: "#f6b73c", duration: 0.35 }, "+=0.45")
    .fromTo(options[1].querySelector("[data-radio]"), { scale: 0 }, { scale: 1, duration: 0.4, ease: "back.out(3)" }, "<")
    .fromTo(q("[data-correct]"), { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.45 }, "+=0.1")
    .fromTo(q("[data-streak]"), { opacity: 0, x: 8 }, { opacity: 1, x: 0, duration: 0.45 }, "+=0.15")
    .fromTo(
      q("[data-streak] svg"),
      { scale: 1, filter: "drop-shadow(0 0 0 rgba(246,183,60,0))" },
      { scale: 1.25, filter: "drop-shadow(0 0 6px rgba(246,183,60,0.9))", duration: 0.4, yoyo: true, repeat: 1 },
    );
}

const OPTIONS = ["Ayodhyā", "Kurukṣetra", "Vṛndāvana", "Dvārakā"];

function QuizCard() {
  return (
    <div data-vignette="quiz" className={card} aria-hidden="true">
      <p className="text-[13px] text-ink-soft">Bhagavad-gītā As It Is, question 1 of 4</p>
      <p className="mt-1 font-display text-lg font-medium leading-snug">Where did Krishna speak Bhagavad-gītā to Arjuna?</p>
      <ul className="mt-4 space-y-2">
        {OPTIONS.map((option) => (
          <li key={option} data-option className="flex items-center gap-3 rounded-xl border border-hairline px-3.5 py-2.5 text-[15px]">
            <span className="grid size-4 place-items-center rounded-full border border-[#cdbfa8]">
              {option === "Kurukṣetra" && <span data-radio className="size-2 rounded-full bg-[#b9821f]" />}
            </span>
            {option}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between gap-3 text-sm font-medium">
        <p data-correct className="flex items-center gap-1.5 text-[#7a5212] opacity-0">
          <Check />
          Correct
        </p>
        <p data-streak className="flex items-center gap-1.5 rounded-full bg-[#fdf3dc] px-3 py-1 text-[#7a5212] opacity-0">
          <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
            <path
              d="M12 3c1.8 3.2 5.5 5.6 5.5 10a5.5 5.5 0 0 1-11 0c0-2.2 1-3.8 2.2-5 .2 1.6 1 2.6 2 3 0-3 .3-5.6 1.3-8Z"
              fill="#f6b73c"
              stroke="#e09a1c"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </svg>
          5-day streak
        </p>
      </div>
    </div>
  );
}

/* ---------- small marks for the hour of each practice ---------- */

function Check() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
      <path d="M3.5 8.5 6.5 11.5 12.5 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const icon = { viewBox: "0 0 16 16", className: "size-3.5", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const };

function MoonIcon() {
  return (
    <svg {...icon}>
      <path d="M10.6 2.6a5.6 5.6 0 1 0 3 9.9A6.2 6.2 0 0 1 10.6 2.6Z" strokeLinejoin="round" />
    </svg>
  );
}

function SunriseIcon() {
  return (
    <svg {...icon}>
      <path d="M2.5 12h11M5 12a3 3 0 0 1 6 0M8 4v2M3.8 6.6l1.1 1.1M12.2 6.6l-1.1 1.1" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg {...icon}>
      <circle cx="8" cy="8" r="2.6" />
      <path d="M8 1.8v1.4M8 12.8v1.4M1.8 8h1.4M12.8 8h1.4M3.6 3.6l1 1M11.4 11.4l1 1M3.6 12.4l1-1M11.4 4.6l1-1" />
    </svg>
  );
}
