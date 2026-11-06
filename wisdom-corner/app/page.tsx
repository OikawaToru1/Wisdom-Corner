import type { Metadata, Viewport } from "next";
import Hero from "@/components/landing/Hero";
import Practices from "@/components/landing/Practices";
import Library from "@/components/landing/Library";
import Closing from "@/components/landing/Closing";
import Footer from "@/components/landing/Footer";
import SmoothScroll from "@/components/landing/SmoothScroll";
import { eczar, mukta } from "@/components/landing/fonts";

export const metadata: Metadata = {
  title: "Wisdom Corner",
  description:
    "A quiet corner for spiritual seekers: a japa counter, a new śloka every day, and quizzes on the books of Srila Prabhupada.",
  openGraph: {
    title: "Wisdom Corner",
    description:
      "Chant your rounds, learn a new śloka each morning, and test your understanding of Srila Prabhupada’s books.",
    type: "website",
  },
};

// Colours the mobile browser bar to match the night sky of the hero.
export const viewport: Viewport = { themeColor: "#140d09" };

export default function Home() {
  return (
    <main
      className={`${eczar.variable} ${mukta.variable} bg-night font-body text-lamplit antialiased`}
    >
      <SmoothScroll />
      <Hero />
      <Practices />
      <Library />
      <Closing />
      <Footer />
    </main>
  );
}
