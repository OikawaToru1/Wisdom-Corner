import Link from "next/link";
import { PRACTICE_LINKS, ROUTES } from "./routes";

const link =
  "rounded-sm transition-colors hover:text-flame focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-saffron";

export default function Footer() {
  return (
    <footer className="-mt-px border-t border-lamplit/10 bg-night text-dusk">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-8 md:grid-cols-[1.6fr_1fr_1fr]">
        <div className="sm:col-span-2 md:col-span-1">
          <p className="font-display text-xl text-lamplit">Wisdom Corner</p>
          <p className="mt-3 max-w-xs text-[15px] leading-relaxed">
            A quiet corner for spiritual seekers, built around the books of Srila Prabhupada.
          </p>
        </div>
        <nav aria-label="Practices">
          <p className="text-sm font-medium text-lamplit">Practices</p>
          <ul className="mt-4 space-y-3 text-[15px]">
            {PRACTICE_LINKS.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className={link}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Account">
          <p className="text-sm font-medium text-lamplit">Account</p>
          <ul className="mt-4 space-y-3 text-[15px]">
            <li>
              <Link href={ROUTES.login} className={link}>
                Log in
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <p className="mx-auto max-w-6xl border-t border-lamplit/10 px-4 py-6 text-[13px] leading-relaxed sm:px-8">
        Quotations and verses from the books of His Divine Grace A.C. Bhaktivedanta Swami Prabhupāda, © The
        Bhaktivedanta Book Trust International.
      </p>
    </footer>
  );
}
