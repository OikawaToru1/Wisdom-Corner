// A page to display comming soon

import Link from "next/link";

export default function MyProgressPage() {
  return (
    <div className="flex flex-col items-center mt-50 h-screen">
      <h1 className="text-4xl font-bold mb-4">My Progress</h1>
      <p className="text-lg text-gray-600">This feature is coming soon!</p>
      <button className="mt-4 px-4 py-2 bg-black text-white rounded hover:bg-gray-800">
        <Link href="/wisdom-quiz">Back to Wisdom Quiz</Link>
      </button>
    </div>
  );
}
