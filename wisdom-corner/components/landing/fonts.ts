import { Eczar, Mukta } from "next/font/google";

// Eczar: an Indian-designed display serif that sets Devanagari and IAST
// transliteration (ā, ṣ, ṇ…) with the same voice. Mukta: a calm humanist sans
// for reading, also built for Latin + Devanagari.
export const eczar = Eczar({
  subsets: ["latin", "latin-ext", "devanagari"],
  weight: ["400", "500", "600"],
  variable: "--font-eczar",
  display: "swap",
});

export const mukta = Mukta({
  subsets: ["latin", "latin-ext", "devanagari"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-mukta",
  display: "swap",
});
