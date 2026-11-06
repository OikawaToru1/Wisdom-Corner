import SideBar from "./SideBar";
import Header from "./Header";
import Body from "./Body";

export default function Home() {
  return <Body/>
  // return (
  //   <div className="bg-[#FCFAF7] h-screen w-screen overflow-hidden flex">
  //     {/* Sidebar - fixed width, non-shrinking */}
  //     <div className="hidden md:block shrink-0 h-full">
  //       <SideBar />
  //     </div>

  //     {/* Main Content Area (Header + Body) */}
  //     <div className="flex-1 flex flex-col h-full overflow-hidden">
  //       <Header />
  //       <main className="flex-1 overflow-y-auto scrollbar-none">
  //         <Body />
  //       </main>
  //     </div>
  //   </div>
  // );
}
