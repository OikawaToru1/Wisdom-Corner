import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-[#FCFAF7] min-h-screen flex ">
      <div className="h-screen bg-[#FFFDF9] border-r border-[#ECE6DD] w-1/4">
        <div className="flex gap-1 items-center select-none cursor-pointer">
          <Image
            src="/favicon.ico"
            alt="Logo"
            width={75}
            height={75}
            className="rounded-full"
          />
          <h2 className="text-xl font-bold ">Wisdom Quiz</h2>
        </div>
        <ul className="flex flex-col gap-4 p-4">
          <li className="text-md p-2 ml-1 rounded-md bg-[#FFF1DD] text-[#4A2316]">
            Home
          </li>
          <li className="text-md text-[#55473F] p-2 ml-1 rounded-md hover:bg-[#F8F4EE] hover:text-[#4A2316]">
            My Progress
          </li>
          <li className="text-md p-2 ml-1 rounded-md hover:bg-[#F8F4EE] hover:text-[#4A2316]">
            All Books
          </li>
          <li className="text-md p-2 ml-1 rounded-md hover:bg-[#F8F4EE] hover:text-[#4A2316]">
            Categories
          </li>
          <li className="text-md p-2 ml-1 rounded-md hover:bg-[#F8F4EE] hover:text-[#4A2316]">
            Bookmarks
          </li>
          <li className="text-md p-2 ml-1 rounded-md hover:bg-[#F8F4EE] hover:text-[#4A2316]">
            Leaderboard
          </li>
          <li className="text-md p-2 ml-1 rounded-md hover:bg-[#F8F4EE] hover:text-[#4A2316]">
            Settings
          </li>
        </ul>
        <div className="bg-[#FFFBF5] border border-[#EFE8E1] shadow-[rgba(70,45,20,0.08)] hover:border-[#F6B73C] w-full h-50 text-center p-4 rounded-md ">
          <p className="text-[#55473F] text-lg">
            The more you know, the more you realise how little you know.{" "}
            <span className="text-[#8E8077]">- Socrates</span>
          </p>
        </div>

        <div className="absolute bottom-0 w-full p-4">
          <div className="flex items-center gap-2">
            <Image
              src="/favicon.ico"
              alt="Profile Picture"
              width={50}
              height={50}
              className="rounded-full"
            />
            <div>
              <p className="text-[#4A2316] font-bold">John Doe</p>
              <p className="text-[#8E8077] text-sm">
                Level 5 - Wisdom Seeker
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-3/4">
        <div className="flex justify-between p-4">
          <div className="flex-1">
            <input
              className="w-1/2 rounded-md px-2 py-1 h-10 bg-[#FFFFFF] border border-[#ECE6DD] placeholder-[#B4A89F] text-[#2B211C] hover:border-[#F6B73C]"
              placeholder="Search..."
            ></input>
            <button className="ml-2 bg-[#F6B73C] text-[#2B211C] hover:bg-[#F6B73C]/80 px-4 py-1 rounded-md">
              Search
            </button>
          </div>

          <div>
            <button className="bg-[#4A2316] hover:bg-[#5D2E1D] text-[#FFFFFF] rounded-md px-4 py-2">
              Login{" "}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
