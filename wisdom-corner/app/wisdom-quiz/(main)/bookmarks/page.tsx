"use client";

import Link from "next/link";
import BookCard from "../BookCard";
import { useBookmarks } from "@/lib/hooks/useBookmark";

export default function BookmarksPage() {
  const { books, loading, loggedIn, error, toggle } = useBookmarks();

  return (
    <div className="w-full min-h-screen bg-[#FCFAF7]/35 px-4 py-6 text-[#2B211C] sm:px-6 lg:px-8">
      <div className="mb-6 border-b border-[#ECE6DD] pb-5">
        <h1 className="text-2xl font-bold">Bookmarks</h1>
        <p className="mt-1 text-sm text-[#B4A89F]">
          Books you saved to come back to.
        </p>
      </div>

      {/* Logged-out visitors can still bookmark; it is saved in this browser only */}
      {!loading && !loggedIn && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#F6B73C]/40 bg-[#FFF1DD] px-4 py-3 text-sm">
          <p>
            You&apos;re not logged in, so these bookmarks are saved on this
            device only.
          </p>
          
          <Link
            href="/login"
            className="rounded-md bg-[#F6B73C] px-3 py-1.5 font-medium text-[#2B211C] hover:bg-[#F6B73C]/80"
          >
            Log in to keep them
          </Link>
          
        </div>
      )}

      {loading ? (
        <p className="text-sm text-[#B4A89F]">Loading bookmarks...</p>
      ) : books.length === 0 ? (
        <div className="space-y-3">
          <p className="text-sm">You haven&apos;t bookmarked any books yet.</p>
          <Link
            href="/wisdom-quiz/books"
            className="inline-block rounded-md border border-[#ECE6DD] bg-white px-4 py-2 text-sm font-medium hover:bg-[#ECE6DD]/50"
          >
            Browse the library
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          {books.map((book) => (
            <BookCard
              key={book._id}
              title={book.title}
              description={book.description}
              imageUrl={book.image || "/perfectQuestion.jpg"}
              href={`/wisdom-quiz/books/${book._id}`}
              bookmarked
              onToggleBookmark={() => toggle(book)}
            />
          ))}
        </div>
      )}
    </div>
  );
}


// export default function BookmarksPage() {
//   const { books, loading, loggedIn, error, toggle } = useBookmarks();

//   return (
//     <div className="w-full min-h-screen bg-[#FCFAF7]/35 px-4 py-6 text-[#2B211C] sm:px-6 lg:px-8">
//       <div className="mb-6 border-b border-[#ECE6DD] pb-5">
//         <h1 className="text-2xl font-bold">Bookmarks</h1>
//         <p className="mt-1 text-sm text-[#B4A89F]">
//           Books you saved to come back to.
//         </p>
//       </div>

//       {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

//       {loading ? (
//         <p className="text-sm text-[#B4A89F]">Loading bookmarks...</p>
//       ) : !loggedIn ? (
//         <div className="space-y-3">
//           <p className="text-sm">Please log in to see your bookmarks.</p>
//           <Link
//             href="/login"
//             className="inline-block rounded-md bg-[#F6B73C] px-4 py-2 text-sm font-medium text-[#2B211C] hover:bg-[#F6B73C]/80"
//           >
//             Log in
//           </Link>
//         </div>
//       ) : books.length === 0 ? (
//         <div className="space-y-3">
//           <p className="text-sm">You haven&apos;t bookmarked any books yet.</p>
//           <Link
//             href="/wisdom-quiz/books"
//             className="inline-block rounded-md border border-[#ECE6DD] bg-white px-4 py-2 text-sm font-medium hover:bg-[#ECE6DD]/50"
//           >
//             Browse the library
//           </Link>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
//           {books.map((book) => (
//             <BookCard
//               key={book._id}
//               title={book.title}
//               description={book.description}
//               imageUrl={book.image || "/perfectQuestion.jpg"}
//               href={`/wisdom-quiz/books/${book._id}`}
//               bookmarked
//               onToggleBookmark={() => toggle(book)}
//             />
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }
