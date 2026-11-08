//Dynamic bookcard component for the wisdom quiz page

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

interface BookCardProps {
  title: string;
  description?: string;
  imageUrl: string | StaticImageData;
  href: string;
  progress?: number; // 0 to 100
}

export default function BookCard({
  title,
  imageUrl,
  href,
  progress = 0,
}: BookCardProps) {
  const percent = Math.min(100, Math.max(0, Math.round(progress)));

  return (
    <div className="group relative flex h-56 w-full sm:h-64 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-md transition-shadow duration-300 ease-in-out hover:shadow-xl">
      {/* Fixed-size cover panel: every book gets the same frame */}
      <div className="relative w-36 shrink-0 overflow-hidden bg-[#FCFAF7] sm:w-44">
        <Image
          className="object-cover transition-all duration-300 ease-in-out group-hover:scale-105"
          src={imageUrl}
          alt={title}
          fill
          sizes="(max-width: 640px) 144px, 176px"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between p-5">
        <h5 className="line-clamp-2 text-lg font-bold tracking-tight text-gray-900">
          {title}
        </h5>

        <div className="flex">
          {/* The only link in the card. The after: overlay makes the whole card clickable. */}
          <Link
            href={href}
            className="flex-1 rounded-md bg-[#F6B73C] px-4 py-2 text-center text-[#2B211C] hover:bg-[#F6B73C]/80 after:absolute after:inset-0"
          >
            View Details
          </Link>
        </div>

        {/* Progress bar to show percentage completed */}
        <div>
          <div className="h-2.5 w-full rounded-full bg-gray-200">
            <div
              className="h-2.5 rounded-full bg-[#F6B73C]"
              style={{ width: `${percent}%` }}
            />
          </div>
          <span className="mt-1 block text-xs text-gray-700">
            Progress: {percent}%
          </span>
        </div>
      </div>
    </div>
  );
}


// Static bookcard component for testing

// import Link from 'next/dist/client/link';
// import Image from 'next/image';

// interface BookCardProps {
//     title: string;
//     description: string;
//     imageUrl: any;
// }

// export default function BookCard({ title, description, imageUrl }: BookCardProps) {
//     return (
//         <div className="w-full   flex  bg-white border border-gray-200 rounded-lg shadow-md  cursor-pointer hover:shadow-xl transition-shadow duration-300 ease-in-out">
//             <Image className="rounded-t-lg hover:scale-105 transition-all duration-300 ease-in-out " src={imageUrl} alt={title} width={180} height={200} />
//             <div className="p-5">
//                 <h5 className="mb-2 text-lg font-bold  tracking-tight text-gray-900">{title}</h5>
//                 {/* <p className="mb-3 text-xs  text-gray-700">{description}</p> */}
//                 <div className=" flex">
//                     <button className="flex-1 bg-[#F6B73C] text-[#2B211C] hover:bg-[#F6B73C]/80 px-4 py-2 rounded-md">
//                         <Link href="wisdom-quiz/books">View Details</Link>
//                     </button>
//                 </div>
//                 {/* Progress bar to show percentages completed */}
//                 <div className="w-full bg-gray-200 rounded-full h-2.5 mt-4">
//                     <div className="bg-[#F6B73C] h-2.5 rounded-full" style={{ width: '50%' }}></div>
//                     </div>
//                     <label className="text-xs text-gray-700">Progress: 50%</label>
//             </div>
//         </div>
//     );
// }
