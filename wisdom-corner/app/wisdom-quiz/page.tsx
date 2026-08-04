import SideBar from "./SideBar";
import Header from "./Header";
import Body from "./Body";

export default function Home() {
    return (
      <div className="bg-[#FCFAF7] max-h-screen  max-w-[100vw] flex ">
        <div className="flex-1 shrink-0 hidden md:block w-1/4 md:w-3/4 lg:w-1/6 h-screen ">
          <SideBar />
        </div>
        <div className="flex flex-col lg:w-4/5 md:w-3/4 w-full  ">
          <Header />
          <Body />
          {/* <footer className="bg-[#FCFAF7] border-t  text-center text-xs p-2">
          &copy; 2023 Wisdom Corner. All rights reserved.
        </footer> */}
        </div>
      </div>
    );
}