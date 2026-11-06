import Link from "next/link";

// Stand-in for the real Wisdom Corner pages so the landing page links resolve in this demo.
export default function Placeholder({ title }: { title: string }) {
  return (
    <main className="grid min-h-svh place-items-center bg-parchment p-8 text-center text-ember">
      <div>
        <h1 className="text-3xl font-semibold">{title}</h1>
        <p className="mt-2 text-ink-soft">This page lives in your Wisdom Corner app.</p>
        <Link href="/" className="mt-6 inline-block underline underline-offset-4">
          Back to the landing page
        </Link>
      </div>
    </main>
  );
}
