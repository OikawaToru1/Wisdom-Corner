// Dynamic bookcard component for the wisdom quiz page

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { Bookmark, ArrowRight, CheckCircle2 } from "lucide-react";

interface BookCardProps {
  title: string;
  description?: string;
  imageUrl: string | StaticImageData;
  href: string;
  progress?: number; // 0 to 100
  bookmarked?: boolean;
  onToggleBookmark?: () => void;
}

export default function BookCard({
  title,
  description,
  imageUrl,
  href,
  progress = 0,
  bookmarked = false,
  onToggleBookmark,
}: BookCardProps) {
  const percent = Math.min(100, Math.max(0, Math.round(progress)));
  const isCompleted = percent === 100;
  const isStarted = percent > 0 && percent < 100;

  return (
    <article className="group relative flex h-60 w-full max-w-[28rem] overflow-hidden rounded-xl border border-stone-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-300/80 hover:shadow-lg sm:h-64">
      {/* Left: Framed Book Cover Panel (prevents cropping text on covers) */}
      <div className="relative flex w-36 shrink-0 items-center justify-center border-r border-stone-100 bg-[#FAF6F0] p-3.5 sm:w-44 sm:p-4">
        <div className="relative h-full w-full overflow-hidden rounded-[4px] shadow-[0_6px_14px_rgba(43,33,28,0.18)] transition-transform duration-300 ease-out group-hover:scale-[1.03]">
          <Image
            src={imageUrl}
            alt={title}
            fill
            sizes="(max-width: 640px) 120px, 150px"
            className="object-contain"
          />
          {/* Subtle spine highlight for book realism */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-gradient-to-r from-black/20 to-transparent" />
        </div>
      </div>

      {/* Right: Content & Actions */}
      <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-5">
        {/* Top: Title, Description & Bookmark */}
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="line-clamp-2 text-base font-bold capitalize leading-snug tracking-tight text-[#2B211C] sm:text-[17px]">
              {title}
            </h3>

            {onToggleBookmark && (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onToggleBookmark();
                }}
                aria-pressed={bookmarked}
                aria-label={
                  bookmarked ? "Remove bookmark" : "Bookmark this book"
                }
                className="relative z-10 -mr-1 -mt-1 shrink-0 rounded-full p-1.5 text-stone-400 transition-colors hover:bg-amber-50 hover:text-[#F6B73C]"
              >
                <Bookmark
                  className={`h-5 w-5 transition-transform active:scale-90 ${
                    bookmarked ? "fill-[#F6B73C] text-[#F6B73C]" : ""
                  }`}
                />
              </button>
            )}
          </div>

          {/* Optional description fills the awkward middle void */}
          {description && (
            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-stone-500 sm:text-[13px]">
              {description}
            </p>
          )}
        </div>

        {/* Bottom: Progress & Full-Width CTA */}
        <div className="space-y-3 pt-2">
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[11px] font-medium text-stone-500">
              <span>{isCompleted ? "Completed" : "Quiz Progress"}</span>
              <span className="tabular-nums font-semibold text-stone-700">
                {percent}%
              </span>
            </div>
            <div
              role="progressbar"
              aria-label="Progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={percent}
              className="h-1.5 w-full overflow-hidden rounded-full bg-stone-100"
            >
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isCompleted ? "bg-emerald-500" : "bg-[#F6B73C]"
                }`}
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>

          <Link
            href={href}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#F6B73C] px-4 py-2 text-xs font-semibold text-[#2B211C] shadow-xs transition-colors hover:bg-[#e5a62b] after:absolute after:inset-0 sm:text-sm"
          >
            {isCompleted ? (
              <>
                <CheckCircle2 className="h-4 w-4" />
                <span>Review Quiz</span>
              </>
            ) : (
              <>
                <span>{isStarted ? "Continue Quiz" : "Start Quiz"}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </>
            )}
          </Link>
        </div>
      </div>
    </article>
  );
}
