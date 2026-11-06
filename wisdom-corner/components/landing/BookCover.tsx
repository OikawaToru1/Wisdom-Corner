import { Fragment } from "react";

type Props = {
  title: string;
  /** Cloth colour of the hardcover. */
  cloth: string;
  className?: string;
};

/**
 * A clothbound hardcover with gold-foil stamping, drawn in CSS so the landing
 * page ships no images. Swap for real cover art whenever you like.
 */
export default function BookCover({ title, cloth, className = "" }: Props) {
  return (
    <div
      className={`relative aspect-[2/3] overflow-hidden rounded-[2px_5px_5px_2px] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_22px_40px_-18px_rgba(43,33,28,0.6),0_6px_12px_-6px_rgba(43,33,28,0.45)] ${className}`}
      style={{ backgroundColor: cloth }}
    >
      {/* woven cloth and light falling across the board */}
      <div aria-hidden="true" className="grain absolute inset-0 opacity-[0.22] mix-blend-overlay" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.10),rgba(255,255,255,0)_40%,rgba(0,0,0,0.18))]"
      />
      {/* hinge where the board meets the spine */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-3.5 bg-[linear-gradient(90deg,rgba(0,0,0,0.45),rgba(255,255,255,0.10)_55%,rgba(0,0,0,0))]"
      />
      <div aria-hidden="true" className="absolute inset-[9px] left-[15px] rounded-[1px] border border-[#d8b060]/65">
        <div className="absolute inset-[4px] border border-[#d8b060]/30" />
      </div>

      <div className="relative flex h-full flex-col items-center justify-between px-5 pb-6 pl-7 pt-8 text-center">
        <LotusMark className="w-8" />
        <p className="bg-[linear-gradient(170deg,#f7de9a,#c9973f_45%,#f2d387_62%,#b5822e)] bg-clip-text font-display text-[1.2rem] font-semibold leading-[1.15] text-transparent">
          {/* keep hyphenated names like "Bhagavad-gītā" on one line */}
          {title.split(" ").map((word, i) => (
            <Fragment key={i}>
              {i > 0 && " "}
              <span className={word.includes("-") ? "whitespace-nowrap" : undefined}>{word}</span>
            </Fragment>
          ))}
        </p>
        <p className="text-[10px] leading-snug text-[#e3be6a]/75">His Divine Grace A.C. Bhaktivedanta Swami Prabhupāda</p>
      </div>
    </div>
  );
}

function LotusMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 20" className={className} aria-hidden="true">
      <g fill="none" stroke="#e3be6a" strokeWidth="1.1" strokeLinejoin="round">
        <path d="M16 18C12.5 14 12.5 7 16 2c3.5 5 3.5 12 0 16Z" />
        <path d="M16 18C11 17 6.5 13 5.5 7.5c4.5.5 8.5 4.5 10.5 10.5Z" />
        <path d="M16 18c5-1 9.5-5 10.5-10.5-4.5.5-8.5 4.5-10.5 10.5Z" />
        <path d="M3 18.5h26" strokeLinecap="round" />
      </g>
    </svg>
  );
}
