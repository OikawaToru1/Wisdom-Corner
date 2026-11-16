import SideBar from "./SideBar";
import Header from "./Header";

export default function WisdomQuizLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[#FCFAF7] h-screen w-screen overflow-hidden flex">
      {/* Sidebar - let SideBar handle mobile rail vs desktop width */}
      <div className="shrink-0 h-full">
        <SideBar />
      </div>

      {/* Main area */}
      <div className="flex-1 min-w-0 flex flex-col h-full overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto scrollbar-none">
          {children}
        </main>
      </div>
    </div>
  );
}
