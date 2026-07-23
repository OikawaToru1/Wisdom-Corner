import Link from "next/link";

export default function Home() {
  return (
    <div className="">
      <div className="w-full h-200 flex justify-center items-center bg-gradient-to-r from-[#F6B73C] to-[#2B211C]">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Welcome to Wisdom Corner</h1>
          <p className="text-lg text-white mb-6">Your gateway to knowledge and enlightenment.</p>
          <Link href="/wisdom-quiz">
            <button className="bg-white text-[#2B211C] px-6 py-3 rounded-md font-semibold hover:bg-gray-200 transition-colors duration-300">
              Start Your Journey
            </button>
          </Link>
        </div>
      </div>
    </div>
  );

}
