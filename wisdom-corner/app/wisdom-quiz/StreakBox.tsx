import {Flame, Check} from "lucide-react";


export default function StreakBox(){
    return (
      <div className="hidden lg:w-1/4 h-45 rounded-3xl border border-[#ECE6DD] p-4 lg:flex lg:flex-col gap-4">
        <div className="flex items-center gap-2"><Flame className="w-9 h-8 text-[#F6B73C] " />
        <p className="text-xs">Streaks</p>
        </div>
        <div>
          {/* All the  streaks of the week  */}
          <div className="flex gap-2">
            <div className="flex flex-col items-center">
              <span className="w-8 h-8 rounded-full bg-[#F6B73C]  text-white flex items-center justify-center"><Check className="w-4 h-4" /></span>{" "}<p className="text-sm">Sun</p>
            </div>
            <div className="flex flex-col items-center">
              <span className="w-8 h-8 rounded-full border border-gray-500  text-white flex items-center justify-center"></span>{" "}<p className="text-sm">Mon</p>
            </div>
            <div className="flex flex-col items-center">
              <span className="w-8 h-8 rounded-full border border-gray-500  text-white flex items-center justify-center"></span>{" "}<p className="text-sm">Tue</p>
            </div>
            <div className="flex flex-col items-center">
              <span className="w-8 h-8 rounded-full border border-gray-500  text-white flex items-center justify-center"></span>{" "}<p className="text-sm">Wed</p>
            </div>
            <div className="flex flex-col items-center">
              <span className="w-8 h-8 rounded-full border border-gray-500  text-white flex items-center justify-center"></span>{" "}<p className="text-sm">Thu</p>
            </div>
            <div className="flex flex-col items-center">
              <span className="w-8 h-8 rounded-full border border-gray-500  text-white flex items-center justify-center"></span>{" "}<p className="text-sm">Fri</p>
            </div>
            <div className="flex flex-col items-center">
              <span className="w-8 h-8 rounded-full border border-gray-500  text-white flex items-center justify-center"></span>{" "}<p className="text-sm">Sat</p>
            </div>
          </div>
          <p className="text-sm mt-4 text-center">Longest Streak: 5 days</p>
        </div>
      </div>
    );
}