"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";

interface Sloka {
  id: string;
  source: "Bhagavad-gītā" | "Śrīmad-Bhāgavatam";
  reference: string;
  devanagari: string;
  transliteration: string;
  translation: string;
  theme: string;
}

// Sample dataset of revered verses with paraphrased English meanings
const SLOKA_DATASET: Sloka[] = [
  {
    id: "bg-2-13",
    source: "Bhagavad-gītā",
    reference: "Bhagavad-gītā 2.13",
    devanagari:
      "देहिनोऽस्मिन्यथा देहे कौमारं यौवनं जरा ।\nतथा देहान्तरप्राप्तिर्धीरस्तत्र न मुह्यति ॥",
    transliteration:
      "dehino 'smin yathā dehe kaumāraṁ yauvanaṁ jarā\ntathā dehāntara-prāptir dhīras tatra na muhyati",
    translation:
      "Just as the embodied soul transitions through childhood, youth, and old age within one body, it similarly passes into another body at the time of death. A steady-minded person is not bewildered by such a change.",
    theme: "Eternal Soul & Reincarnation",
  },
  {
    id: "bg-4-7",
    source: "Bhagavad-gītā",
    reference: "Bhagavad-gītā 4.7",
    devanagari:
      "यदा यदा हि धर्मस्य ग्लानिर्भवति भारत ।\nअभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम् ॥",
    transliteration:
      "yadā yadā hi dharmasya glānir bhavati bhārata\nabhyutthānam adharmasya tadātmānaṁ sṛjāmy aham",
    translation:
      "Whenever and wherever there is a decline in righteousness and a rise in unrighteousness, O descendant of Bharata, at that time I manifest Myself.",
    theme: "Divine Descent & Dharma",
  },
  {
    id: "sb-1-2-18",
    source: "Śrīmad-Bhāgavatam",
    reference: "Śrīmad-Bhāgavatam 1.2.18",
    devanagari:
      "नष्टप्रायेष्वभद्रेषु नित्यं भागवतसेवया ।\nभगवत्युत्तमश्लोके भक्तिर्भवति नैष्ठिकी ॥",
    transliteration:
      "naṣṭa-prāyeṣv abhadreṣu nityaṁ bhāgavata-sevayā\nbhagavaty uttama-śloke bhaktir bhavati naiṣṭhikī",
    translation:
      "By regularly attending to the teachings of Śrīmad-Bhāgavatam and serving the pure devotee, all that is troublesome to the heart is almost completely destroyed, and unalloyed loving service to the Supreme Lord is established.",
    theme: "Purification Through Hearing",
  },
  {
    id: "bg-18-66",
    source: "Bhagavad-gītā",
    reference: "Bhagavad-gītā 18.66",
    devanagari:
      "सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज ।\nअहं त्वां सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः ॥",
    transliteration:
      "sarva-dharmān parityajya mām ekaṁ śaraṇaṁ vraja\naham tvāṁ sarva-pāpebhyo mokṣayiṣyāmi mā śucaḥ",
    translation:
      "Abandon all varieties of worldly duties and simply surrender unto Me alone. I shall deliver you from all sinful reactions; do not fear.",
    theme: "Surrender & Refuge",
  },
  {
    id: "sb-11-9-29",
    source: "Śrīmad-Bhāgavatam",
    reference: "Śrīmad-Bhāgavatam 11.9.29",
    devanagari:
      "लब्ध्वा सुदुर्लभमिदं बहुसंभवान्ते\nमानुष्यमर्थदमणिप्पमपीह धीरः ।",
    transliteration:
      "labdhvā su-durlabham idaṁ bahu-sambhavānte\nmānuṣyam arthadam anityam apīha dhīraḥ",
    translation:
      "After many births, one obtains this rare human form of life, which although temporary, affords the highest opportunity to achieve spiritual perfection.",
    theme: "Value of Human Birth",
  },
];

export default function SlokaPage() {
  const [selectedSource, setSelectedSource] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentSloka, setCurrentSloka] = useState<Sloka>(SLOKA_DATASET[0]);
  const [reciteMode, setReciteMode] = useState<boolean>(false);
  const [isClient, setIsClient] = useState<boolean>(false);

  // Set initial random verse after mounting on client to prevent SSR hydration mismatches
  useEffect(() => {
    setIsClient(true);
    const randomIndex = Math.floor(Math.random() * SLOKA_DATASET.length);
    setCurrentSloka(SLOKA_DATASET[randomIndex]);
  }, []);

  // Filter dataset based on selected scripture and search terms
  const filteredSlokas = useMemo(() => {
    return SLOKA_DATASET.filter((item) => {
      const matchesSource =
        selectedSource === "All" || item.source === selectedSource;
      const query = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !query ||
        item.reference.toLowerCase().includes(query) ||
        item.transliteration.toLowerCase().includes(query) ||
        item.translation.toLowerCase().includes(query) ||
        item.theme.toLowerCase().includes(query) ||
        item.devanagari.includes(query);

      return matchesSource && matchesQuery;
    });
  }, [selectedSource, searchQuery]);

  // Select a random Śloka from the currently active filter list
  const pickRandomSloka = useCallback(() => {
    const list = filteredSlokas.length > 0 ? filteredSlokas : SLOKA_DATASET;
    const randomIndex = Math.floor(Math.random() * list.length);
    setCurrentSloka(list[randomIndex]);
    setReciteMode(false);
  }, [filteredSlokas]);

  return (
    <main className="min-h-screen w-full bg-[#FAF6F0] text-[#36251B] flex flex-col justify-between items-center p-6 sm:p-12 select-none font-serif">
      {/* Top Header Navigation */}
      <header className="w-full max-w-3xl flex justify-between items-center border-b border-[#EADFCF] pb-4">
        <div className="flex items-center space-x-3 sm:space-x-4">
          <Link
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-[#EFE8DD] hover:bg-[#E2D6C5] text-[#36251B] text-xs font-sans transition-colors border border-[#DECFC0]"
            href="/"
            title="Return to Home Page"
          >
            <span>←</span>
            <span>Home</span>
          </Link>

          <div>
            <h1 className="text-lg sm:text-2xl font-normal tracking-wide">
              Daily Śloka Sanctuary
            </h1>
            <p className="text-xs sm:text-sm text-[#8C7A6B] font-sans mt-0.5">
              Bhagavad-gītā & Śrīmad-Bhāgavatam
            </p>
          </div>
        </div>

        {/* Randomize / New Verse Button */}
        <button
          onClick={pickRandomSloka}
          className="flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#EFE8DD] hover:bg-[#E2D6C5] text-[#36251B] text-xs font-sans transition-colors border border-[#DECFC0]"
          title="Load Another Śloka"
        >
          <span>✨</span>
          <span>New Śloka</span>
        </button>
      </header>

      {/* Scripture Selection & Search Bar */}
      <section className="w-full max-w-3xl my-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans">
        {/* Source Filter Tabs */}
        <div className="flex items-center space-x-1 sm:space-x-2 bg-[#EFE8DD] p-1 rounded-full border border-[#DECFC0] w-full sm:w-auto">
          {["All", "Bhagavad-gītā", "Śrīmad-Bhāgavatam"].map((source) => (
            <button
              key={source}
              onClick={() => setSelectedSource(source)}
              className={`px-3 py-1.5 rounded-full text-xs transition-colors flex-1 sm:flex-none text-center ${
                selectedSource === source
                  ? "bg-[#36251B] text-[#FAF6F0] font-medium"
                  : "text-[#8C7A6B] hover:text-[#36251B]"
              }`}
            >
              {source === "Śrīmad-Bhāgavatam" ? "Bhāgavatam" : source}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="w-full sm:w-72 relative">
          <input
            type="text"
            placeholder="Search verse, keyword or theme..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-1.5 rounded-full bg-[#EFE8DD] border border-[#DECFC0] text-xs text-[#36251B] placeholder-[#8C7A6B] focus:outline-none focus:ring-1 focus:ring-[#36251B]"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#8C7A6B]"
            >
              ✕
            </button>
          )}
        </div>
      </section>

      {/* Main Śloka Card Container */}
      <section className="w-full max-w-3xl my-auto py-4">
        <div className="bg-[#FAF7F2] rounded-[28px] p-8 sm:p-12 shadow-sm border border-[#E8DFD1] flex flex-col space-y-8 relative">
          {/* Top Info Bar */}
          <div className="flex justify-between items-center text-xs sm:text-sm text-[#8C7A6B] font-sans border-b border-[#EADFCF] pb-4">
            <span className="uppercase tracking-wider">Today’s śloka</span>
            <span className="font-serif font-medium text-[#36251B]">
              {currentSloka.reference}
            </span>
          </div>

          {/* Devanagari Script */}
          <div className="text-center sm:text-left">
            <p
              className={`text-2xl sm:text-3xl text-[#36251B] font-serif leading-relaxed whitespace-pre-line tracking-wide transition-all duration-300 ${
                reciteMode ? "blur-md select-none opacity-40" : "opacity-100"
              }`}
            >
              {currentSloka.devanagari}
            </p>
          </div>

          {/* Roman Transliteration with Diacritics */}
          <div className="text-center sm:text-left">
            <p
              className={`text-base sm:text-lg text-[#5A483C] font-serif leading-relaxed italic whitespace-pre-line transition-all duration-300 ${
                reciteMode ? "blur-sm select-none opacity-40" : "opacity-100"
              }`}
            >
              {currentSloka.transliteration}
            </p>
          </div>

          {/* English Meaning / Paraphrased Translation */}
          <div className="text-center sm:text-left">
            <p
              className={`text-sm sm:text-base text-[#36251B] font-sans leading-relaxed transition-all duration-300 ${
                reciteMode ? "blur-md select-none opacity-30" : "opacity-100"
              }`}
            >
              {currentSloka.translation}
            </p>
          </div>

          {/* Bottom Card Action Bar */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#EADFCF]">
            <button
              onClick={() => setReciteMode((prev) => !prev)}
              className="px-5 py-2 rounded-full bg-[#FAF6F0] hover:bg-[#EFE8DD] text-[#36251B] text-xs font-sans border border-[#DECFC0] transition-colors"
            >
              {reciteMode ? "👁️ Reveal Text" : "Recite from memory"}
            </button>

            <span className="text-xs text-[#8C7A6B] font-sans">
              Theme:{" "}
              <strong className="text-[#36251B]">{currentSloka.theme}</strong>
            </span>
          </div>
        </div>
      </section>

      {/* Quick Select Grid / List of Filtered Ślokas */}
      {filteredSlokas.length > 0 && (
        <footer className="w-full max-w-3xl pt-6 border-t border-[#EADFCF] flex flex-col items-center space-y-3">
          <span className="text-xs text-[#8C7A6B] font-sans">
            Explore Available Verses ({filteredSlokas.length})
          </span>

          <div className="flex flex-wrap justify-center gap-2">
            {filteredSlokas.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentSloka(item);
                  setReciteMode(false);
                }}
                className={`px-3 py-1 rounded-full text-xs font-sans transition-colors border ${
                  currentSloka.id === item.id
                    ? "bg-[#36251B] text-[#FAF6F0] border-[#36251B]"
                    : "bg-[#EFE8DD] text-[#36251B] border-[#DECFC0] hover:bg-[#E2D6C5]"
                }`}
              >
                {item.reference}
              </button>
            ))}
          </div>
        </footer>
      )}
    </main>
  );
}
