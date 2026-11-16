// "use client";

// import { Sloka } from "@/lib/types/sloka";
// import { useState, useEffect, useMemo, useCallback } from "react";
// import Link from "next/link";

// const SOURCES = ["All", "Bhagavad-gītā", "Śrīmad-Bhāgavatam"];
// const PAGE_SIZE = 9; // Set to 9 for a balanced 3x3 grid layout

// export default function SlokaPage() {
//   const [slokas, setSlokas] = useState<Sloka[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);

//   const [selectedSource, setSelectedSource] = useState<string>("All");
//   const [selectedTheme, setSelectedTheme] = useState<string>("All");
//   const [searchQuery, setSearchQuery] = useState<string>("");

//   const [currentSloka, setCurrentSloka] = useState<Sloka | null>(null);
//   const [reciteMode, setReciteMode] = useState<boolean>(false);

//   // Library View Toggle: 'grid' (compact micro-cards) vs 'list' (descriptive view)
//   const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

//   const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

//   // Fetch slokas
//   useEffect(() => {
//     const controller = new AbortController();

//     async function loadSlokas() {
//       try {
//         const res = await fetch("/api/slokas", {
//           signal: controller.signal,
//         });

//         if (!res.ok) {
//           throw new Error(`Request failed (${res.status})`);
//         }

//         const json = await res.json();
//         const data: Sloka[] = json.data ?? [];

//         setSlokas(data);

//         if (data.length > 0) {
//           setCurrentSloka(data[Math.floor(Math.random() * data.length)]);
//         }
//       } catch (err: unknown) {
//         if (err instanceof Error && err.name !== "AbortError") {
//           setError(err.message || "Something went wrong.");
//         }
//       } finally {
//         if (!controller.signal.aborted) {
//           setLoading(false);
//         }
//       }
//     }

//     loadSlokas();

//     return () => controller.abort();
//   }, []);

//   // Dynamically extract unique themes based on current scripture filter
//   const availableThemes = useMemo(() => {
//     const themesSet = new Set<string>();
//     slokas.forEach((item) => {
//       if (selectedSource === "All" || item.source === selectedSource) {
//         if (item.theme) themesSet.add(item.theme);
//       }
//     });
//     return ["All", ...Array.from(themesSet)];
//   }, [slokas, selectedSource]);

//   // Filter slokas by source, theme, and search query
//   const filteredSlokas = useMemo(() => {
//     const query = searchQuery.toLowerCase().trim();

//     return slokas.filter((item) => {
//       const matchesSource =
//         selectedSource === "All" || item.source === selectedSource;

//       const matchesTheme =
//         selectedTheme === "All" || item.theme === selectedTheme;

//       const matchesQuery =
//         !query ||
//         item.reference.toLowerCase().includes(query) ||
//         item.transliteration.toLowerCase().includes(query) ||
//         item.translation.toLowerCase().includes(query) ||
//         item.theme.toLowerCase().includes(query) ||
//         item.devanagari.includes(query);

//       return matchesSource && matchesTheme && matchesQuery;
//     });
//   }, [slokas, selectedSource, selectedTheme, searchQuery]);

//   // Reset pagination and theme when main filters change
//   useEffect(() => {
//     setVisibleCount(PAGE_SIZE);
//   }, [selectedSource, selectedTheme, searchQuery]);

//   // Reset theme filter when changing source
//   const handleSourceChange = (source: string) => {
//     setSelectedSource(source);
//     setSelectedTheme("All");
//   };

//   const visibleSlokas = filteredSlokas.slice(0, visibleCount);

//   // Select a random sloka from filtered dataset
//   const pickRandomSloka = useCallback(() => {
//     if (filteredSlokas.length === 0) return;

//     const randomIndex = Math.floor(Math.random() * filteredSlokas.length);
//     setCurrentSloka(filteredSlokas[randomIndex]);
//     setReciteMode(false);
//   }, [filteredSlokas]);

//   // Select a specific sloka and scroll up smoothly
//   const selectSloka = (item: Sloka) => {
//     setCurrentSloka(item);
//     setReciteMode(false);

//     window.scrollTo({
//       top: 0,
//       behavior: "smooth",
//     });
//   };

//   // Loading state
//   if (loading) {
//     return (
//       <main className="min-h-screen flex items-center justify-center bg-[#FAF6F0] text-[#36251B] font-serif">
//         <p className="animate-pulse text-sm text-[#8C7A6B]">
//           Loading ślokas...
//         </p>
//       </main>
//     );
//   }

//   // Error state
//   if (error) {
//     return (
//       <main className="min-h-screen flex items-center justify-center bg-[#FAF6F0] text-[#36251B] font-serif">
//         <div className="text-center space-y-4">
//           <p className="text-rose-600 text-sm">Error: {error}</p>
//           <button
//             onClick={() => window.location.reload()}
//             className="px-4 py-2 rounded-full bg-[#EFE8DD] border border-[#DECFC0] text-xs font-sans hover:bg-[#E2D6C5] transition-colors"
//           >
//             Try Again
//           </button>
//         </div>
//       </main>
//     );
//   }

//   return (
//     <main className="min-h-screen w-full bg-[#FAF6F0] text-[#36251B] flex flex-col items-center p-6 sm:p-12 font-serif">
//       {/* Header */}
//       <header className="w-full max-w-3xl flex justify-between items-center border-b border-[#EADFCF] pb-4">
//         <div className="flex items-center space-x-3 sm:space-x-4">
//           <Link
//             className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-[#EFE8DD] hover:bg-[#E2D6C5] text-[#36251B] text-xs font-sans transition-colors border border-[#DECFC0]"
//             href="/"
//             title="Return to Home Page"
//           >
//             <span>←</span>
//             <span>Home</span>
//           </Link>

//           <div>
//             <h1 className="text-lg sm:text-2xl font-normal tracking-wide">
//               Daily Śloka Sanctuary
//             </h1>
//             <p className="text-xs sm:text-sm text-[#8C7A6B] font-sans mt-0.5">
//               Bhagavad-gītā & Śrīmad-Bhāgavatam
//             </p>
//           </div>
//         </div>

//         <button
//           onClick={pickRandomSloka}
//           disabled={filteredSlokas.length === 0}
//           className="flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#EFE8DD] hover:bg-[#E2D6C5] disabled:opacity-40 disabled:cursor-not-allowed text-[#36251B] text-xs font-sans transition-colors border border-[#DECFC0]"
//           title="Load Another Śloka"
//         >
//           <span>✨</span>
//           <span>New Śloka</span>
//         </button>
//       </header>

//       {/* Source Selection & Search */}
//       <section className="w-full max-w-3xl my-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans">
//         {/* Source Filter */}
//         <div className="flex items-center space-x-1 sm:space-x-2 bg-[#EFE8DD] p-1 rounded-full border border-[#DECFC0] w-full sm:w-auto">
//           {SOURCES.map((source) => (
//             <button
//               key={source}
//               onClick={() => handleSourceChange(source)}
//               className={`px-3 py-1.5 rounded-full text-xs transition-colors flex-1 sm:flex-none text-center ${
//                 selectedSource === source
//                   ? "bg-[#36251B] text-[#FAF6F0] font-medium"
//                   : "text-[#8C7A6B] hover:text-[#36251B]"
//               }`}
//             >
//               {source === "Śrīmad-Bhāgavatam" ? "Bhāgavatam" : source}
//             </button>
//           ))}
//         </div>

//         {/* Search */}
//         <div className="w-full sm:w-72 relative">
//           <input
//             type="text"
//             placeholder="Search verse, keyword or theme..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             className="w-full px-4 py-2 rounded-full bg-[#EFE8DD] border border-[#DECFC0] text-xs text-[#36251B] placeholder-[#8C7A6B] focus:outline-none focus:ring-1 focus:ring-[#36251B]"
//           />

//           {searchQuery && (
//             <button
//               onClick={() => setSearchQuery("")}
//               className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#8C7A6B]"
//               aria-label="Clear search"
//             >
//               ✕
//             </button>
//           )}
//         </div>
//       </section>

//       {/* Main Reading Card */}
//       <section className="w-full max-w-3xl my-4">
//         {currentSloka ? (
//           <div className="bg-[#FAF7F2] rounded-[28px] p-8 sm:p-12 shadow-sm border border-[#E8DFD1] flex flex-col space-y-8 relative">
//             {/* Top Info */}
//             <div className="flex justify-between items-center text-xs sm:text-sm text-[#8C7A6B] font-sans border-b border-[#EADFCF] pb-4 gap-3">
//               <span className="uppercase tracking-wider">Today’s śloka</span>
//               <span className="font-serif font-medium text-[#36251B]">
//                 {currentSloka.reference}
//               </span>
//             </div>

//             {/* Devanagari */}
//             <div className="text-center sm:text-left">
//               <p
//                 className={`text-2xl sm:text-3xl text-[#36251B] font-serif leading-relaxed whitespace-pre-line tracking-wide transition-all duration-300 ${
//                   reciteMode ? "blur-md select-none opacity-40" : "opacity-100"
//                 }`}
//               >
//                 {currentSloka.devanagari}
//               </p>
//             </div>

//             {/* Transliteration */}
//             <div className="text-center sm:text-left">
//               <p
//                 className={`text-base sm:text-lg text-[#5A483C] font-serif leading-relaxed italic whitespace-pre-line transition-all duration-300 ${
//                   reciteMode ? "blur-sm select-none opacity-40" : "opacity-100"
//                 }`}
//               >
//                 {currentSloka.transliteration}
//               </p>
//             </div>

//             {/* Translation */}
//             <div className="text-center sm:text-left">
//               <p
//                 className={`text-sm sm:text-base text-[#36251B] font-sans leading-relaxed transition-all duration-300 ${
//                   reciteMode ? "blur-md select-none opacity-30" : "opacity-100"
//                 }`}
//               >
//                 {currentSloka.translation}
//               </p>
//             </div>

//             {/* Bottom Actions */}
//             <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#EADFCF]">
//               <button
//                 onClick={() => setReciteMode((prev) => !prev)}
//                 className="px-5 py-2 rounded-full bg-[#FAF6F0] hover:bg-[#EFE8DD] text-[#36251B] text-xs font-sans border border-[#DECFC0] transition-colors"
//               >
//                 {reciteMode ? "👁️ Reveal Text" : "Recite from memory"}
//               </button>

//               <span className="text-xs text-[#8C7A6B] font-sans">
//                 Theme:{" "}
//                 <strong className="text-[#36251B]">{currentSloka.theme}</strong>
//               </span>
//             </div>
//           </div>
//         ) : (
//           <div className="bg-[#FAF7F2] rounded-[28px] p-10 text-center border border-[#E8DFD1]">
//             <p className="text-[#8C7A6B]">
//               {slokas.length === 0
//                 ? "No ślokas have been added yet."
//                 : "No matching verses found. Try another search or filter."}
//             </p>
//           </div>
//         )}
//       </section>

//       {/* Redesigned Verse Library Section */}
//       <section className="w-full max-w-3xl mt-10 mb-8">
//         {/* Library Controls Bar */}
//         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-5 border-b border-[#EADFCF] pb-4">
//           <div>
//             <h2 className="text-xl text-[#36251B] tracking-wide">
//               Verse Library
//             </h2>
//             <p className="text-xs text-[#8C7A6B] font-sans mt-0.5">
//               Explore and select verses from your collection
//             </p>
//           </div>

//           <div className="flex items-center space-x-3 w-full sm:w-auto justify-between sm:justify-end">
//             <span className="text-xs text-[#8C7A6B] font-sans">
//               {filteredSlokas.length}{" "}
//               {filteredSlokas.length === 1 ? "verse" : "verses"}
//             </span>

//             {/* View Switcher (Grid vs List) */}
//             <div className="flex items-center bg-[#EFE8DD] p-0.5 rounded-full border border-[#DECFC0] text-xs font-sans">
//               <button
//                 onClick={() => setViewMode("grid")}
//                 className={`px-3 py-1 rounded-full transition-colors ${
//                   viewMode === "grid"
//                     ? "bg-[#36251B] text-[#FAF6F0]"
//                     : "text-[#8C7A6B] hover:text-[#36251B]"
//                 }`}
//                 title="Grid View (Compact Cards)"
//               >
//                 Grid
//               </button>
//               <button
//                 onClick={() => setViewMode("list")}
//                 className={`px-3 py-1 rounded-full transition-colors ${
//                   viewMode === "list"
//                     ? "bg-[#36251B] text-[#FAF6F0]"
//                     : "text-[#8C7A6B] hover:text-[#36251B]"
//                 }`}
//                 title="List View (Detailed)"
//               >
//                 List
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Theme Pills Sub-Filter */}
//         {availableThemes.length > 2 && (
//           <div className="flex items-center space-x-2 overflow-x-auto pb-3 mb-4 scrollbar-none font-sans">
//             <span className="text-xs text-[#8C7A6B] shrink-0 mr-1">Theme:</span>
//             {availableThemes.map((theme) => (
//               <button
//                 key={theme}
//                 onClick={() => setSelectedTheme(theme)}
//                 className={`px-3 py-1 rounded-full text-xs shrink-0 transition-colors border ${
//                   selectedTheme === theme
//                     ? "bg-[#EFE8DD] text-[#36251B] border-[#BCA58C] font-medium"
//                     : "bg-[#FAF7F2] text-[#8C7A6B] border-[#E8DFD1] hover:text-[#36251B]"
//                 }`}
//               >
//                 {theme}
//               </button>
//             ))}
//           </div>
//         )}

//         {/* Verse Cards Display */}
//         {filteredSlokas.length > 0 ? (
//           viewMode === "grid" ? (
//             /* COMPACT GRID VIEW (3 Columns on Desktop, 2 on Tablet, 1 on Mobile) */
//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
//               {visibleSlokas.map((item) => {
//                 const isSelected = currentSloka?.id === item.id;

//                 return (
//                   <button
//                     key={item.id}
//                     onClick={() => selectSloka(item)}
//                     className={`group text-left p-4 rounded-2xl border transition-all flex flex-col justify-between space-y-3 relative overflow-hidden ${
//                       isSelected
//                         ? "bg-[#EFE8DD] border-[#BCA58C] shadow-sm"
//                         : "bg-[#FAF7F2] border-[#E8DFD1] hover:bg-[#F3ECE0] hover:border-[#DECFC0]"
//                     }`}
//                   >
//                     <div>
//                       {/* Badge Header */}
//                       <div className="flex justify-between items-center mb-1.5">
//                         <span className="text-xs font-medium font-serif text-[#36251B]">
//                           {item.reference}
//                         </span>
//                         {isSelected && (
//                           <span
//                             className="w-2 h-2 rounded-full bg-[#D9933B]"
//                             title="Active Verse"
//                           />
//                         )}
//                       </div>

//                       {/* Theme Tag */}
//                       <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-sans bg-[#EFE8DD] text-[#8C7A6B] border border-[#E0D5C5]">
//                         {item.theme}
//                       </span>

//                       {/* Micro Preview snippet */}
//                       <p className="text-xs text-[#5A483C] font-serif line-clamp-2 mt-2 opacity-90">
//                         {item.devanagari || item.transliteration}
//                       </p>
//                     </div>

//                     <div className="text-[11px] text-[#8C7A6B] font-sans pt-2 border-t border-[#E8DFD1]/60 flex items-center justify-between">
//                       <span className="truncate">{item.source}</span>
//                       <span className="group-hover:translate-x-0.5 transition-transform text-[#36251B]">
//                         →
//                       </span>
//                     </div>
//                   </button>
//                 );
//               })}
//             </div>
//           ) : (
//             /* DETAILED LIST VIEW (Clean & Spacious) */
//             <div className="space-y-2">
//               {visibleSlokas.map((item) => {
//                 const isSelected = currentSloka?.id === item.id;

//                 return (
//                   <button
//                     key={item.id}
//                     onClick={() => selectSloka(item)}
//                     className={`w-full text-left p-4 rounded-2xl border transition-all ${
//                       isSelected
//                         ? "bg-[#EFE8DD] border-[#BCA58C]"
//                         : "bg-[#FAF7F2] border-[#E8DFD1] hover:bg-[#F3ECE0]"
//                     }`}
//                   >
//                     <div className="flex justify-between items-start gap-4">
//                       <div className="min-w-0 space-y-1">
//                         <div className="flex items-center space-x-2">
//                           <h3 className="text-sm font-medium font-serif text-[#36251B]">
//                             {item.reference}
//                           </h3>
//                           <span className="text-[10px] font-sans px-2 py-0.5 rounded-full bg-[#EFE8DD] text-[#8C7A6B]">
//                             {item.theme}
//                           </span>
//                         </div>

//                         <p className="text-xs text-[#5A483C] font-sans line-clamp-2 pt-0.5">
//                           {item.translation}
//                         </p>
//                       </div>

//                       {isSelected && (
//                         <span className="text-[11px] text-[#D9933B] font-sans font-medium shrink-0 pt-0.5">
//                           Reading Now
//                         </span>
//                       )}
//                     </div>
//                   </button>
//                 );
//               })}
//             </div>
//           )
//         ) : (
//           <div className="text-center py-12 bg-[#FAF7F2] rounded-2xl border border-[#E8DFD1]">
//             <p className="text-sm text-[#8C7A6B] font-sans">
//               No verses found matching your criteria.
//             </p>
//             <p className="text-xs text-[#A39486] mt-1 font-sans">
//               Try clearing your search or selecting another theme.
//             </p>
//           </div>
//         )}

//         {/* Load More Button */}
//         {visibleCount < filteredSlokas.length && (
//           <button
//             onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
//             className="w-full mt-5 py-3 rounded-2xl border border-[#DECFC0] text-xs text-[#5A483C] font-sans hover:bg-[#EFE8DD] transition-colors bg-[#FAF7F2]"
//           >
//             Load More Verses
//             <span className="ml-2 text-[#8C7A6B]">
//               ({filteredSlokas.length - visibleCount} remaining)
//             </span>
//           </button>
//         )}

//         {/* End of List Message */}
//         {filteredSlokas.length > 0 && visibleCount >= filteredSlokas.length && (
//           <p className="text-center text-xs text-[#A39486] mt-5 font-sans">
//             You’ve reached the end of this collection.
//           </p>
//         )}
//       </section>

//       {/* Footer */}
//       <footer className="w-full max-w-3xl border-t border-[#EADFCF] pt-5 pb-2 text-center">
//         <p className="text-xs text-[#A39486] font-sans">
//           A quiet space for reflection, learning and devotion.
//         </p>
//       </footer>
//     </main>
//   );
// }

"use client";

import { Sloka } from "@/lib/types/sloka";
import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import Link from "next/link";

const SOURCES = ["All", "Bhagavad-gītā", "Śrīmad-Bhāgavatam"];

export default function SlokaPage() {
  const [slokas, setSlokas] = useState<Sloka[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedSource, setSelectedSource] = useState<string>("All");
  const [selectedTheme, setSelectedTheme] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const [currentSloka, setCurrentSloka] = useState<Sloka | null>(null);
  const [reciteMode, setReciteMode] = useState<boolean>(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const searchInputRef = useRef<HTMLInputElement>(null);

  // Fetch slokas
  useEffect(() => {
    const controller = new AbortController();

    async function loadSlokas() {
      try {
        const res = await fetch("/api/slokas", {
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error(`Request failed (${res.status})`);
        }

        const json = await res.json();
        const data: Sloka[] = json.data ?? [];

        setSlokas(data);

        if (data.length > 0) {
          setCurrentSloka(data[Math.floor(Math.random() * data.length)]);
        }
      } catch (err: unknown) {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadSlokas();

    return () => controller.abort();
  }, []);

  // Dynamically extract unique themes based on current scripture filter
  const availableThemes = useMemo(() => {
    const themesSet = new Set<string>();
    slokas.forEach((item) => {
      if (selectedSource === "All" || item.source === selectedSource) {
        if (item.theme) themesSet.add(item.theme);
      }
    });
    return ["All", ...Array.from(themesSet)];
  }, [slokas, selectedSource]);

  // Filter slokas by source, theme, and search query
  const filteredSlokas = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    return slokas.filter((item) => {
      const matchesSource =
        selectedSource === "All" || item.source === selectedSource;

      const matchesTheme =
        selectedTheme === "All" || item.theme === selectedTheme;

      const matchesQuery =
        !query ||
        item.reference.toLowerCase().includes(query) ||
        item.transliteration.toLowerCase().includes(query) ||
        item.translation.toLowerCase().includes(query) ||
        item.theme.toLowerCase().includes(query) ||
        item.devanagari.includes(query);

      return matchesSource && matchesTheme && matchesQuery;
    });
  }, [slokas, selectedSource, selectedTheme, searchQuery]);

  // Current index within filtered list for Prev/Next navigation
  const currentIndex = useMemo(() => {
    if (!currentSloka) return -1;
    return filteredSlokas.findIndex((s) => s.id === currentSloka.id);
  }, [filteredSlokas, currentSloka]);

  const handleSourceChange = (source: string) => {
    setSelectedSource(source);
    setSelectedTheme("All");
  };

  // Select a random sloka from filtered dataset
  const pickRandomSloka = useCallback(() => {
    if (filteredSlokas.length === 0) return;
    if (filteredSlokas.length === 1) {
      setCurrentSloka(filteredSlokas[0]);
      setReciteMode(false);
      return;
    }

    let nextSloka = currentSloka;
    while (nextSloka?.id === currentSloka?.id) {
      const randomIndex = Math.floor(Math.random() * filteredSlokas.length);
      nextSloka = filteredSlokas[randomIndex];
    }

    setCurrentSloka(nextSloka);
    setReciteMode(false);
  }, [filteredSlokas, currentSloka]);

  // Step to previous or next verse
  const goToRelativeVerse = useCallback(
    (offset: number) => {
      if (filteredSlokas.length === 0) return;

      if (currentIndex === -1) {
        setCurrentSloka(filteredSlokas[0]);
      } else {
        const nextIndex =
          (currentIndex + offset + filteredSlokas.length) %
          filteredSlokas.length;
        setCurrentSloka(filteredSlokas[nextIndex]);
      }
      setReciteMode(false);
    },
    [filteredSlokas, currentIndex],
  );

  // Select a specific sloka from drawer
  const selectSloka = (item: Sloka) => {
    setCurrentSloka(item);
    setReciteMode(false);
    setIsDrawerOpen(false);
  };

  // Copy verse to clipboard
  const copyCurrentSloka = async () => {
    if (!currentSloka) return;
    const text = `${currentSloka.reference}\n\n${currentSloka.devanagari}\n\n${currentSloka.transliteration}\n\n"${currentSloka.translation}"`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Keyboard shortcuts: Esc to close drawer, Cmd/Ctrl+K to open search, Left/Right arrows to navigate
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsDrawerOpen((prev) => !prev);
        return;
      }

      if (e.key === "Escape" && isDrawerOpen) {
        setIsDrawerOpen(false);
        return;
      }

      // Avoid hijacking arrow keys when typing in search input or drawer is open
      if (
        isDrawerOpen ||
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA"
      ) {
        return;
      }

      if (e.key === "ArrowLeft") {
        goToRelativeVerse(-1);
      } else if (e.key === "ArrowRight") {
        goToRelativeVerse(1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isDrawerOpen, goToRelativeVerse]);

  // Auto-focus search input when drawer opens & lock body scroll
  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = "hidden";
      const timer = setTimeout(() => searchInputRef.current?.focus(), 100);
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = "";
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [isDrawerOpen]);

  // Loading state
  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#FAF6F0] text-[#36251B] font-serif">
        <p className="animate-pulse text-sm text-[#8C7A6B]">
          Loading ślokas...
        </p>
      </main>
    );
  }

  // Error state
  if (error) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#FAF6F0] text-[#36251B] font-serif">
        <div className="text-center space-y-4">
          <p className="text-rose-600 text-sm">Error: {error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 rounded-full bg-[#EFE8DD] border border-[#DECFC0] text-xs font-sans hover:bg-[#E2D6C5] transition-colors"
          >
            Try Again
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen w-full bg-[#FAF6F0] text-[#36251B] flex flex-col justify-between items-center p-4 sm:p-8 lg:p-10 font-serif relative overflow-x-hidden">
      {/* Top Navigation Bar */}
      <header className="w-full max-w-4xl flex flex-wrap justify-between items-center gap-4 border-b border-[#EADFCF] pb-4">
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
            <h1 className="text-lg sm:text-xl font-normal tracking-wide">
              Daily Śloka Sanctuary
            </h1>
            <p className="text-[11px] sm:text-xs text-[#8C7A6B] font-sans">
              Bhagavad-gītā & Śrīmad-Bhāgavatam
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2 font-sans">
          <button
            onClick={pickRandomSloka}
            disabled={filteredSlokas.length === 0}
            className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-[#EFE8DD] hover:bg-[#E2D6C5] disabled:opacity-40 disabled:cursor-not-allowed text-[#36251B] text-xs transition-colors border border-[#DECFC0]"
            title="Load a Random Śloka"
          >
            <span>✨</span>
            <span className="hidden sm:inline">Random</span>
          </button>

          <button
            onClick={() => setIsDrawerOpen(true)}
            className="flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#36251B] hover:bg-[#4A3528] text-[#FAF6F0] text-xs transition-colors shadow-sm"
            title="Browse & Search Verse Library (Ctrl+K)"
          >
            <span>☰</span>
            <span>Library</span>
            <span className="px-1.5 py-0.2 rounded-full bg-[#FAF6F0]/15 text-[10px]">
              {slokas.length}
            </span>
          </button>
        </div>
      </header>

      {/* Center Stage: Contemplative Reading Card */}
      <section className="w-full max-w-3xl my-auto py-8 flex flex-col">
        {currentSloka ? (
          <>
            <article className="bg-[#FAF7F2] rounded-[28px] p-7 sm:p-12 shadow-sm border border-[#E8DFD1] flex flex-col space-y-7 relative transition-all">
              {/* Top Card Metadata */}
              <div className="flex flex-wrap justify-between items-center text-xs sm:text-sm text-[#8C7A6B] font-sans border-b border-[#EADFCF] pb-4 gap-2">
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EFE8DD] text-[#5A483C] text-[11px] border border-[#E0D5C5]">
                    {currentSloka.source}
                  </span>
                  <span className="text-xs text-[#8C7A6B]">
                    • {currentSloka.theme}
                  </span>
                </div>

                <span className="font-serif font-medium text-[#36251B] text-sm sm:text-base">
                  {currentSloka.reference}
                </span>
              </div>

              {/* Devanagari */}
              <p
                className={`text-2xl sm:text-3xl text-[#36251B] font-serif leading-relaxed whitespace-pre-line tracking-wide text-center sm:text-left transition-all duration-300 ${
                  reciteMode ? "blur-md select-none opacity-40" : "opacity-100"
                }`}
              >
                {currentSloka.devanagari}
              </p>

              {/* Transliteration */}
              <p
                className={`text-base sm:text-lg text-[#5A483C] font-serif leading-relaxed italic whitespace-pre-line text-center sm:text-left transition-all duration-300 ${
                  reciteMode ? "blur-sm select-none opacity-40" : "opacity-100"
                }`}
              >
                {currentSloka.transliteration}
              </p>

              {/* Translation */}
              <p
                className={`text-sm sm:text-base text-[#36251B] font-sans leading-relaxed text-center sm:text-left transition-all duration-300 ${
                  reciteMode ? "blur-md select-none opacity-30" : "opacity-100"
                }`}
              >
                {currentSloka.translation}
              </p>

              {/* Card Bottom Controls */}
              <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#EADFCF] font-sans">
                <button
                  onClick={() => setReciteMode((prev) => !prev)}
                  className={`px-4 py-2 rounded-full text-xs border transition-colors ${
                    reciteMode
                      ? "bg-[#36251B] text-[#FAF6F0] border-[#36251B]"
                      : "bg-[#FAF6F0] hover:bg-[#EFE8DD] text-[#36251B] border-[#DECFC0]"
                  }`}
                >
                  {reciteMode ? "👁️ Reveal Text" : "Recite from memory"}
                </button>

                <button
                  onClick={copyCurrentSloka}
                  className="px-4 py-2 rounded-full bg-[#FAF6F0] hover:bg-[#EFE8DD] text-[#5A483C] text-xs border border-[#DECFC0] transition-colors"
                >
                  {copied ? "✓ Copied" : "Copy Verse"}
                </button>
              </div>
            </article>

            {/* Sequential Prev / Next Navigation */}
            {filteredSlokas.length > 1 && (
              <div className="flex items-center justify-between mt-5 px-2 font-sans text-xs text-[#8C7A6B]">
                <button
                  onClick={() => goToRelativeVerse(-1)}
                  className="flex items-center space-x-1.5 px-3.5 py-2 rounded-full hover:bg-[#EFE8DD] text-[#5A483C] transition-colors"
                  title="Previous Verse (Left Arrow)"
                >
                  <span>←</span>
                  <span>Previous</span>
                </button>

                <span className="text-[11px] text-[#A39486]">
                  {currentIndex !== -1
                    ? `${currentIndex + 1} of ${filteredSlokas.length}`
                    : `${filteredSlokas.length} verses`}
                  {selectedSource !== "All" && ` in ${selectedSource}`}
                </span>

                <button
                  onClick={() => goToRelativeVerse(1)}
                  className="flex items-center space-x-1.5 px-3.5 py-2 rounded-full hover:bg-[#EFE8DD] text-[#5A483C] transition-colors"
                  title="Next Verse (Right Arrow)"
                >
                  <span>Next</span>
                  <span>→</span>
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="bg-[#FAF7F2] rounded-[28px] p-10 text-center border border-[#E8DFD1] space-y-4">
            <p className="text-[#8C7A6B]">
              {slokas.length === 0
                ? "No ślokas have been added yet."
                : "No verses match your active filters."}
            </p>
            {slokas.length > 0 && (
              <button
                onClick={() => {
                  setSelectedSource("All");
                  setSelectedTheme("All");
                  setSearchQuery("");
                }}
                className="px-4 py-2 rounded-full bg-[#EFE8DD] text-xs font-sans text-[#36251B] border border-[#DECFC0]"
              >
                Reset Filters
              </button>
            )}
          </div>
        )}
      </section>

      {/* Minimal Footer */}
      <footer className="w-full max-w-4xl border-t border-[#EADFCF] pt-4 text-center">
        <p className="text-xs text-[#A39486] font-sans">
          A quiet space for reflection, learning and devotion.
        </p>
      </footer>

      {/* SLIDE-OVER VERSE LIBRARY DRAWER */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#36251B]/30 backdrop-blur-[2px] transition-opacity"
          onClick={() => setIsDrawerOpen(false)}
        >
          {/* Drawer Panel */}
          <aside
            className="w-full max-w-md h-full bg-[#FAF6F0] border-l border-[#E8DFD1] shadow-2xl flex flex-col p-5 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="flex justify-between items-center border-b border-[#EADFCF] pb-4 shrink-0">
              <div>
                <h2 className="text-lg font-medium text-[#36251B]">
                  Verse Library
                </h2>
                <p className="text-xs text-[#8C7A6B] font-sans">
                  Showing {filteredSlokas.length} of {slokas.length} verses
                </p>
              </div>

              <button
                onClick={() => setIsDrawerOpen(false)}
                className="w-8 h-8 rounded-full bg-[#EFE8DD] hover:bg-[#E2D6C5] text-[#36251B] flex items-center justify-center text-xs font-sans border border-[#DECFC0] transition-colors"
                aria-label="Close Library"
              >
                ✕
              </button>
            </div>

            {/* Search & Filters */}
            <div className="py-4 space-y-3 border-b border-[#EADFCF] shrink-0 font-sans">
              {/* Search Box */}
              <div className="relative">
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search reference, Sanskrit, or meaning..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-full bg-[#EFE8DD] border border-[#DECFC0] text-xs text-[#36251B] placeholder-[#8C7A6B] focus:outline-none focus:ring-1 focus:ring-[#36251B]"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#8C7A6B] hover:text-[#36251B]"
                    aria-label="Clear search"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Scripture Tabs */}
              <div className="flex items-center space-x-1 bg-[#EFE8DD] p-1 rounded-full border border-[#DECFC0]">
                {SOURCES.map((source) => (
                  <button
                    key={source}
                    onClick={() => handleSourceChange(source)}
                    className={`px-2.5 py-1.5 rounded-full text-xs transition-colors flex-1 text-center ${
                      selectedSource === source
                        ? "bg-[#36251B] text-[#FAF6F0] font-medium"
                        : "text-[#8C7A6B] hover:text-[#36251B]"
                    }`}
                  >
                    {source === "Śrīmad-Bhāgavatam" ? "Bhāgavatam" : source}
                  </button>
                ))}
              </div>

              {/* Theme Filter Pills */}
              {availableThemes.length > 2 && (
                <div className="flex items-center space-x-1.5 overflow-x-auto pt-1 pb-0.5 scrollbar-none">
                  {availableThemes.map((theme) => (
                    <button
                      key={theme}
                      onClick={() => setSelectedTheme(theme)}
                      className={`px-3 py-1 rounded-full text-[11px] shrink-0 transition-colors border ${
                        selectedTheme === theme
                          ? "bg-[#EFE8DD] text-[#36251B] border-[#BCA58C] font-medium"
                          : "bg-[#FAF7F2] text-[#8C7A6B] border-[#E8DFD1] hover:text-[#36251B]"
                      }`}
                    >
                      {theme}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Scrollable Verse List */}
            <div className="flex-1 overflow-y-auto pt-4 space-y-2.5 pr-1">
              {filteredSlokas.length > 0 ? (
                filteredSlokas.map((item) => {
                  const isSelected = currentSloka?.id === item.id;

                  return (
                    <button
                      key={item.id}
                      onClick={() => selectSloka(item)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all ${
                        isSelected
                          ? "bg-[#EFE8DD] border-[#BCA58C] shadow-sm"
                          : "bg-[#FAF7F2] border-[#E8DFD1] hover:bg-[#F3ECE0]"
                      }`}
                    >
                      <div className="flex justify-between items-center gap-2 mb-1">
                        <span className="text-sm font-medium font-serif text-[#36251B]">
                          {item.reference}
                        </span>
                        <span className="text-[10px] font-sans px-2 py-0.5 rounded-full bg-[#EFE8DD] text-[#8C7A6B] border border-[#E0D5C5] shrink-0">
                          {item.theme}
                        </span>
                      </div>

                      <p className="text-xs text-[#5A483C] font-serif line-clamp-1 opacity-85 mt-1">
                        {item.devanagari || item.transliteration}
                      </p>

                      <p className="text-xs text-[#6E5C4F] font-sans line-clamp-2 mt-1">
                        {item.translation}
                      </p>
                    </button>
                  );
                })
              ) : (
                <div className="text-center py-12 bg-[#FAF7F2] rounded-2xl border border-[#E8DFD1]">
                  <p className="text-sm text-[#8C7A6B] font-sans">
                    No matching verses found.
                  </p>
                  <button
                    onClick={() => {
                      setSelectedSource("All");
                      setSelectedTheme("All");
                      setSearchQuery("");
                    }}
                    className="mt-3 px-3.5 py-1.5 rounded-full bg-[#EFE8DD] text-xs font-sans text-[#36251B] border border-[#DECFC0]"
                  >
                    Clear all filters
                  </button>
                </div>
              )}
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}