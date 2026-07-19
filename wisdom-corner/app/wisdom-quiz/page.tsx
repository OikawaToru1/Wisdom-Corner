import SideBar from "./SideBar";
import Header from "./Header";
import Body from "./Body";

export default function Home() {
    return (
      <div className="bg-[#FCFAF7] h-screen w-full flex ">
        <SideBar />
       <div className="flex-1 flex flex-col justify-center w-full ">
         <Header />
         <Body />
       </div>
      </div>
    );
}