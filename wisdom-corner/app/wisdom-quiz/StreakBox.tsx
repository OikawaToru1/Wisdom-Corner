
export default function StreakBox(){
    return (
       <div className="hidden lg:w-1/4 h-45 rounded-3xl border border-[#ECE6DD] p-4 lg:flex lg:flex-col gap-4">
        <div>
            Streaks : 0 
        </div>
        <div>
            {/* All the  streaks of the week  */}
            <div className="flex gap-2">
                <div className="w-8 h-8 rounded-full bg-[#F6B73C]">Sun </div>
                <div className="w-8 h-8 rounded-full bg-[#F6B73C]">Mon </div>
                <div className="w-8 h-8 rounded-full bg-[#F6B73C]">Tue </div>
                <div className="w-8 h-8 rounded-full bg-[#F6B73C]">Wed </div>
                <div className="w-8 h-8 rounded-full bg-[#F6B73C]">Thu </div>
                <div className="w-8 h-8 rounded-full bg-[#F6B73C]">Fri </div>
                <div className="w-8 h-8 rounded-full bg-[#F6B73C]">Sat </div>   
            </div>
        </div>
       </div>
    )
}