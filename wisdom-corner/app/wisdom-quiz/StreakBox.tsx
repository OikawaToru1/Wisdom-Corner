


export default function StreakBox(){
    return (
      <div className="hidden lg:w-1/4 h-45 rounded-3xl border border-[#ECE6DD] p-4 lg:flex lg:flex-col gap-4">
        <div>Streaks : 0</div>
        <div>
          {/* All the  streaks of the week  */}
          <div className="flex gap-2">
            <div className="flex flex-col items-center">
              <span className="w-8 h-8 rounded-full bg-[#F6B73C]  text-white flex items-center justify-center">A</span>{" "}<p className="text-sm">Sun</p>
            </div>
            <div className="flex flex-col items-center">
              <span className="w-8 h-8 rounded-full bg-[#F6B73C]  text-white flex items-center justify-center">A</span>{" "}<p className="text-sm">Mon</p>
            </div>
            <div className="flex flex-col items-center">
              <span className="w-8 h-8 rounded-full bg-[#F6B73C]  text-white flex items-center justify-center">A</span>{" "}<p className="text-sm">Tue</p>
            </div>
            <div className="flex flex-col items-center">
              <span className="w-8 h-8 rounded-full bg-[#F6B73C]  text-white flex items-center justify-center">A</span>{" "}<p className="text-sm">Wed</p>
            </div>
            <div className="flex flex-col items-center">
              <span className="w-8 h-8 rounded-full bg-[#F6B73C]  text-white flex items-center justify-center">A</span>{" "}<p className="text-sm">Thu</p>
            </div>
            <div className="flex flex-col items-center">
              <span className="w-8 h-8 rounded-full bg-[#F6B73C]  text-white flex items-center justify-center">A</span>{" "}<p className="text-sm">Fri</p>
            </div>
            <div className="flex flex-col items-center">
              <span className="w-8 h-8 rounded-full bg-[#F6B73C]  text-white flex items-center justify-center">A</span>{" "}<p className="text-sm">Sat</p>
            </div>
            
  
           
          </div>
        </div>
      </div>
    );
}