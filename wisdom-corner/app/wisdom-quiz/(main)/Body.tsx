//sample 2 for body

"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Banner from "./Banner";
import StreakBox from "./StreakBox";
import BookCard from "./BookCard";
import fallbackImage from "../../../public/perfectQuestion.jpg";

interface Book {
  _id: string;
  title: string;
  author: string;
  description: string;
  image?: string;
  category?: string;
}

const navButtonClass =
  "px-3 py-1.5 text-sm font-medium border border-[#ECE6DD] bg-white text-[#2B211C] rounded-md hover:bg-[#ECE6DD]/50 transition-colors cursor-pointer";

export default function Body() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const currentBooksRef = useRef<HTMLDivElement>(null);
  const categoryBooksRef = useRef<HTMLDivElement>(null);

  // ---- Load books from the same API the Book Library page uses ----
  useEffect(() => {
    const controller = new AbortController();

    async function loadBooks() {
      try {
        const res = await fetch("/api/books/all", { signal: controller.signal });
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        const json = await res.json();
        setBooks(json.data);
      } catch (err: any) {
        if (err.name !== "AbortError") setError(err.message ?? "Something went wrong");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadBooks();
    return () => controller.abort();
  }, []);

  // Tabs come from the books themselves: "All" plus every category that exists
  const categories = useMemo(() => {
    const unique = new Set<string>();
    books.forEach((b) => {
      if (b.category) unique.add(b.category);
    });
    return ["All", ...Array.from(unique)];
  }, [books]);

  const categoryBooks = useMemo(
    () =>
      selectedCategory === "All"
        ? books
        : books.filter((b) => b.category === selectedCategory),
    [books, selectedCategory],
  );

  const scrollSlider = (
    ref: React.RefObject<HTMLDivElement | null>,
    direction: "left" | "right",
  ) => {
    if (ref.current) {
      const scrollAmount = 320;
      ref.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  // One slider used by both sections: handles loading, error and empty states too
  const renderSlider = (
    list: Book[],
    ref: React.RefObject<HTMLDivElement | null>,
  ) => {
    if (loading) return <p className="text-sm text-[#B4A89F]">Loading books...</p>;
    if (error)
      return <p className="text-sm text-red-600">Could not load books: {error}</p>;
    if (list.length === 0)
      return <p className="text-sm text-[#B4A89F]">No books found.</p>;

    return (
      <>
        <div
          ref={ref}
          className="flex gap-4 overflow-x-auto scrollbar-none pb-2 scroll-smooth"
        >
          {list.map((book) => (
            <div className="shrink-0 w-72 md:w-80 flex" key={book._id}>
              <BookCard
                title={book.title}
                description={book.description}
                imageUrl={book.image || fallbackImage}
                href={`/wisdom-quiz/books/${book._id}`}
              />
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-2 pt-1">
          <button onClick={() => scrollSlider(ref, "left")} className={navButtonClass}>
            Prev
          </button>
          <button onClick={() => scrollSlider(ref, "right")} className={navButtonClass}>
            Next
          </button>
        </div>
      </>
    );
  };

  return (
    <div className="w-full bg-[#FCFAF7]/35 min-h-screen flex flex-col justify-between">
      <div className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        {/* Banner & Streak Section */}
        <div className="w-full flex flex-col lg:flex-row h-auto lg:h-64 gap-4 items-center justify-between">
          <Banner />
          <StreakBox />
        </div>

        {/* Current Books Section */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[#2B211C]">Current Books</h2>
          {renderSlider(books, currentBooksRef)}
        </section>

        {/* Browse by Category Section */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[#2B211C]">Browse by Category</h2>

          <div>
            <ul className="flex flex-wrap items-center gap-2">
              {categories.map((category) => (
                <li key={category}>
                  <button
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-1.5 border rounded-md text-sm font-medium transition-colors cursor-pointer ${
                      selectedCategory === category
                        ? "bg-[#4A2316] text-white shadow-sm"
                        : "border-[#ECE6DD] bg-white text-[#2B211C] hover:border-[#F6B73C]"
                    }`}
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {renderSlider(categoryBooks, categoryBooksRef)}
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-[#FCFAF7] border-t border-[#ECE6DD] text-center text-xs text-[#B4A89F] py-3 mt-8">
        &copy; {new Date().getFullYear()} Wisdom Corner. All rights reserved.
      </footer>
    </div>
  );
}
 


// sample 1

// "use client";

// import React, { useEffect, useMemo, useRef, useState } from "react";
// import Link from "next/link";
// import Banner from "./Banner";
// import StreakBox from "./StreakBox";
// import BookCard from "./BookCard";
// import fallbackImage from "../../../public/perfectQuestion.jpg";

// interface Book {
//   _id: string;
//   title: string;
//   author: string;
//   description: string;
//   image?: string;
//   category?: string;
// }

// const navButtonClass =
//   "px-3 py-1.5 text-sm font-medium border border-[#ECE6DD] bg-white text-[#2B211C] rounded-md hover:bg-[#ECE6DD]/50 transition-colors cursor-pointer";

// export default function Body() {
//   const [books, setBooks] = useState<Book[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [selectedCategory, setSelectedCategory] = useState("All");

//   const currentBooksRef = useRef<HTMLDivElement>(null);
//   const categoryBooksRef = useRef<HTMLDivElement>(null);

//   // ---- Load books from the same API the Book Library page uses ----
//   useEffect(() => {
//     const controller = new AbortController();

//     async function loadBooks() {
//       try {
//         const res = await fetch("/api/books/all", {
//           signal: controller.signal,
//         });
//         if (!res.ok) throw new Error(`Request failed (${res.status})`);
//         const json = await res.json();
//         setBooks(json.data);
//       } catch (err: any) {
//         if (err.name !== "AbortError")
//           setError(err.message ?? "Something went wrong");
//       } finally {
//         if (!controller.signal.aborted) setLoading(false);
//       }
//     }

//     loadBooks();
//     return () => controller.abort();
//   }, []);

//   // Tabs come from the books themselves: "All" plus every category that exists
//   const categories = useMemo(() => {
//     const unique = new Set<string>();
//     books.forEach((b) => {
//       if (b.category) unique.add(b.category);
//     });
//     return ["All", ...Array.from(unique)];
//   }, [books]);

//   const categoryBooks = useMemo(
//     () =>
//       selectedCategory === "All"
//         ? books
//         : books.filter((b) => b.category === selectedCategory),
//     [books, selectedCategory],
//   );

//   const scrollSlider = (
//     ref: React.RefObject<HTMLDivElement | null>,
//     direction: "left" | "right",
//   ) => {
//     if (ref.current) {
//       const scrollAmount = 320;
//       ref.current.scrollBy({
//         left: direction === "left" ? -scrollAmount : scrollAmount,
//         behavior: "smooth",
//       });
//     }
//   };

//   // One slider used by both sections: handles loading, error and empty states too
//   const renderSlider = (
//     list: Book[],
//     ref: React.RefObject<HTMLDivElement | null>,
//   ) => {
//     if (loading)
//       return <p className="text-sm text-[#B4A89F]">Loading books...</p>;
//     if (error)
//       return (
//         <p className="text-sm text-red-600">Could not load books: {error}</p>
//       );
//     if (list.length === 0)
//       return <p className="text-sm text-[#B4A89F]">No books found.</p>;

//     return (
//       <>
//         <div
//           ref={ref}
//           className="flex gap-4 overflow-x-auto scrollbar-none pb-2 scroll-smooth"
//         >
//           {list.map((book) => (
//             <div className="shrink-0 w-72 md:w-80" key={book._id}>
//               <Link href={`/wisdom-quiz/books/${book._id}`} className="block">
//                 <BookCard
//                   title={book.title}
//                   description={book.description}
//                   imageUrl={book.image || fallbackImage}
//                 />
//               </Link>
//             </div>
//           ))}
//         </div>

//         <div className="flex justify-end gap-2 pt-1">
//           <button
//             onClick={() => scrollSlider(ref, "left")}
//             className={navButtonClass}
//           >
//             Prev
//           </button>
//           <button
//             onClick={() => scrollSlider(ref, "right")}
//             className={navButtonClass}
//           >
//             Next
//           </button>
//         </div>
//       </>
//     );
//   };

//   return (
//     <div className="w-full bg-[#FCFAF7]/35 min-h-screen flex flex-col justify-between">
//       <div className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-8">
//         {/* Banner & Streak Section */}
//         <div className="w-full flex flex-col lg:flex-row h-auto lg:h-64 gap-4 items-center justify-between">
//           <Banner />
//           <StreakBox />
//         </div>

//         {/* Current Books Section */}
//         <section className="space-y-4">
//           <h2 className="text-xl font-bold text-[#2B211C]">Current Books</h2>
//           {renderSlider(books, currentBooksRef)}
//         </section>

//         {/* Browse by Category Section */}
//         <section className="space-y-4">
//           <h2 className="text-xl font-bold text-[#2B211C]">
//             Browse by Category
//           </h2>

//           <div>
//             <ul className="flex flex-wrap items-center gap-2">
//               {categories.map((category) => (
//                 <li key={category}>
//                   <button
//                     onClick={() => setSelectedCategory(category)}
//                     className={`px-4 py-1.5 border rounded-md text-sm font-medium transition-colors cursor-pointer ${
//                       selectedCategory === category
//                         ? "bg-[#4A2316] text-white shadow-sm"
//                         : "border-[#ECE6DD] bg-white text-[#2B211C] hover:border-[#F6B73C]"
//                     }`}
//                   >
//                     {category}
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {renderSlider(categoryBooks, categoryBooksRef)}
//         </section>
//       </div>

//       {/* Footer */}
//       <footer className="bg-[#FCFAF7] border-t border-[#ECE6DD] text-center text-xs text-[#B4A89F] py-3 mt-8">
//         &copy; {new Date().getFullYear()} Wisdom Corner. All rights reserved.
//       </footer>
//     </div>
//   );
// }




// static bookcard component for testing
// "use client";

// import React, { useRef } from "react";
// import Banner from "./Banner";
// import StreakBox from "./StreakBox";
// import BookCard from "./BookCard";
// import bookImage from "../../../public/perfectQuestion.jpg";

// export default function Body() {
//   const books = [
//     {
//       title: "Perfect Question Perfect Answer",
//       description:
//         "A beginner-friendly book that explains the philosophy of Krishna consciousness in a simple and easy-to-understand manner.",
//       imageUrl: bookImage,
//     },
//     {
//       title: "Perfect Question Perfect Answer",
//       description:
//         "A beginner-friendly book that explains the philosophy of Krishna consciousness in a simple and easy-to-understand manner.",
//       imageUrl: bookImage,
//     },
//     {
//       title: "Perfect Question Perfect Answer",
//       description:
//         "A beginner-friendly book that explains the philosophy of Krishna consciousness in a simple and easy-to-understand manner.",
//       imageUrl: bookImage,
//     },
//     {
//       title: "Perfect Question Perfect Answer",
//       description:
//         "A beginner-friendly book that explains the philosophy of Krishna consciousness in a simple and easy-to-understand manner.",
//       imageUrl: bookImage,
//     },
//     {
//       title: "Perfect Question Perfect Answer",
//       description:
//         "A beginner-friendly book that explains the philosophy of Krishna consciousness in a simple and easy-to-understand manner.",
//       imageUrl: bookImage,
//     },
//   ];

//   const currentBooksRef = useRef<HTMLDivElement>(null);
//   const categoryBooksRef = useRef<HTMLDivElement>(null);

//   const scrollSlider = (
//     ref: React.RefObject<HTMLDivElement | null>,
//     direction: "left" | "right",
//   ) => {
//     if (ref.current) {
//       const scrollAmount = 320;
//       ref.current.scrollBy({
//         left: direction === "left" ? -scrollAmount : scrollAmount,
//         behavior: "smooth",
//       });
//     }
//   };

//   return (
//     <div className="w-full bg-[#FCFAF7]/35 min-h-screen flex flex-col justify-between">
//       {/* Expanded container width to utilize screen space */}
//       <div className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-8">
//         {/* Banner & Streak Section - Stretches fluidly across the screen */}
//         <div className="w-full flex flex-col lg:flex-row h-auto lg:h-64 gap-4 items-center justify-between">
//           <Banner />
//           <StreakBox />
//         </div>

//         {/* Current Books Section */}
//         <section className="space-y-4">
//           <h2 className="text-xl font-bold text-[#2B211C]">Current Books</h2>

//           <div
//             ref={currentBooksRef}
//             className="flex gap-4 overflow-x-auto scrollbar-none pb-2 scroll-smooth"
//           >
//             {books.map((book, index) => (
//               <div className="shrink-0 w-72 md:w-80" key={index}>
//                 <BookCard
//                   title={book.title}
//                   description={book.description}
//                   imageUrl={book.imageUrl}
//                 />
//               </div>
//             ))}
//           </div>

//           <div className="flex justify-end gap-2 pt-1">
//             <button
//               onClick={() => scrollSlider(currentBooksRef, "left")}
//               className="px-3 py-1.5 text-sm font-medium border border-[#ECE6DD] bg-white text-[#2B211C] rounded-md hover:bg-[#ECE6DD]/50 transition-colors cursor-pointer"
//             >
//               Prev
//             </button>
//             <button
//               onClick={() => scrollSlider(currentBooksRef, "right")}
//               className="px-3 py-1.5 text-sm font-medium border border-[#ECE6DD] bg-white text-[#2B211C] rounded-md hover:bg-[#ECE6DD]/50 transition-colors cursor-pointer"
//             >
//               Next
//             </button>
//           </div>
//         </section>

//         {/* Browse by Category Section */}
//         <section className="space-y-4">
//           <h2 className="text-xl font-bold text-[#2B211C]">
//             Browse by Category
//           </h2>

//           <div>
//             <ul className="flex flex-wrap items-center gap-2">
//               <li>
//                 <button className="px-4 py-1.5 border rounded-md bg-[#4A2316] text-white text-sm font-medium shadow-sm cursor-pointer">
//                   All
//                 </button>
//               </li>
//               <li>
//                 <button className="px-4 py-1.5 border border-[#ECE6DD] bg-white text-[#2B211C] text-sm font-medium rounded-md hover:border-[#F6B73C] transition-colors cursor-pointer">
//                   Beginner
//                 </button>
//               </li>
//               <li>
//                 <button className="px-4 py-1.5 border border-[#ECE6DD] bg-white text-[#2B211C] text-sm font-medium rounded-md hover:border-[#F6B73C] transition-colors cursor-pointer">
//                   Intermediate
//                 </button>
//               </li>
//               <li>
//                 <button className="px-4 py-1.5 border border-[#ECE6DD] bg-white text-[#2B211C] text-sm font-medium rounded-md hover:border-[#F6B73C] transition-colors cursor-pointer">
//                   Advanced
//                 </button>
//               </li>
//             </ul>
//           </div>

//           <div
//             ref={categoryBooksRef}
//             className="flex gap-4 overflow-x-auto scrollbar-none pb-2 scroll-smooth"
//           >
//             {books.map((book, index) => (
//               <div className="shrink-0 w-72 md:w-80" key={index}>
//                 <BookCard
//                   title={book.title}
//                   description={book.description}
//                   imageUrl={book.imageUrl}
//                 />
//               </div>
//             ))}
//           </div>

//           <div className="flex justify-end gap-2 pt-1">
//             <button
//               onClick={() => scrollSlider(categoryBooksRef, "left")}
//               className="px-3 py-1.5 text-sm font-medium border border-[#ECE6DD] bg-white text-[#2B211C] rounded-md hover:bg-[#ECE6DD]/50 transition-colors cursor-pointer"
//             >
//               Prev
//             </button>
//             <button
//               onClick={() => scrollSlider(categoryBooksRef, "right")}
//               className="px-3 py-1.5 text-sm font-medium border border-[#ECE6DD] bg-white text-[#2B211C] rounded-md hover:bg-[#ECE6DD]/50 transition-colors cursor-pointer"
//             >
//               Next
//             </button>
//           </div>
//         </section>
//       </div>

//       {/* Footer */}
//       <footer className="bg-[#FCFAF7] border-t border-[#ECE6DD] text-center text-xs text-[#B4A89F] py-3 mt-8">
//         &copy; {new Date().getFullYear()} Wisdom Corner. All rights reserved.
//       </footer>
//     </div>
//   );
// }
