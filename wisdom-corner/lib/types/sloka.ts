export const SLOKA_SOURCES = ["Bhagavad-gītā", "Śrīmad-Bhāgavatam"] as const;
export type SlokaSource = (typeof SLOKA_SOURCES)[number];

export interface Sloka {
  id: string;
  source: SlokaSource;
  reference: string;
  devanagari: string;
  transliteration: string;
  translation: string;
  theme: string;
}
