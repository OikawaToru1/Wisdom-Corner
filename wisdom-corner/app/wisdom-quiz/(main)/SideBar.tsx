"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Lotus from "../../../public/lotus.svg";
import Link from "next/link";
import {
  PanelLeftClose,
  PanelLeftOpen,
  House,
  Trophy,
  BookOpen,
  ListSortDescending,
  BookmarkCheck,
  Podium,
} from "lucide-react";

const navItems = [
  { label: "Home", href: "/wisdom-quiz", icon: House },
  { label: "My Progress", href: "/wisdom-quiz/my-progress", icon: Trophy },
  { label: "All Books", href: "/wisdom-quiz/books", icon: BookOpen },
  {
    label: "Categories",
    href: "/wisdom-quiz/categories",
    icon: ListSortDescending,
  },
  { label: "Bookmarks", href: "/wisdom-quiz/bookmarks", icon: BookmarkCheck },
  { label: "Leaderboard", href: "/wisdom-quiz/leaderboard", icon: Podium },
];

export default function SideBar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      className={`hidden md:flex h-full shrink-0 flex-col justify-between bg-white border-r border-[#ECE6DD] select-none overflow-hidden whitespace-nowrap transition-[width] duration-300 ${
        isCollapsed ? "w-[72px] p-3" : "w-64 lg:w-72 p-5"
      }`}
    >
      {/* Top: logo, toggle, nav */}
      <div>
        <div
          className={`flex items-center mb-6 ${
            isCollapsed ? "justify-center" : "justify-between"
          }`}
        >
          {!isCollapsed && (
            <Link
              href="/wisdom-quiz"
              className="flex items-center gap-2 focus:outline-none"
            >
              <Image
                src="/favicon.ico"
                alt="Logo"
                width={36}
                height={36}
                className="rounded-full object-cover"
              />
              <h2 className="text-lg font-bold text-[#2B211C]">Wisdom Quiz</h2>
            </Link>
          )}

          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 rounded-md text-[#55473F] hover:bg-[#F8F4EE] hover:text-[#4A2316] transition-colors cursor-pointer"
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            type="button"
          >
            {isCollapsed ? (
              <PanelLeftOpen className="w-5 h-5" />
            ) : (
              <PanelLeftClose className="w-5 h-5" />
            )}
          </button>
        </div>

        <nav aria-label="Main">
          <ul className="flex flex-col gap-1">
            {navItems.map(({ label, href, icon: Icon }) => {
              const isActive =
                href === "/wisdom-quiz"
                  ? pathname === href
                  : pathname.startsWith(href);

              return (
                <li key={href}>
                  <Link
                    href={href}
                    title={isCollapsed ? label : undefined}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-lg py-2.5 text-sm font-medium transition-colors ${
                      isCollapsed ? "justify-center px-0" : "px-3.5"
                    } ${
                      isActive
                        ? "bg-[#FFF1DD] text-[#4A2316]"
                        : "text-[#55473F] hover:bg-[#F8F4EE] hover:text-[#4A2316]"
                    }`}
                  >
                    <Icon className="w-5 h-5 shrink-0" />
                    {!isCollapsed && <span className="truncate">{label}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Bottom: quote + profile */}
      <div className="space-y-4 pt-4">
        {!isCollapsed && (
          <div className="relative overflow-hidden bg-[#FFFBF5] border border-[#EFE8E1] p-4 rounded-xl text-center whitespace-normal">
            <p className="text-[#55473F] text-xs lg:text-sm leading-relaxed relative z-10 italic">
              &ldquo;The more you know, the more you realise how little you
              know.&rdquo;
              <span className="block text-[#8E8077] text-xs font-semibold mt-1 not-italic">
                — Socrates
              </span>
            </p>
            <Image
              src={Lotus}
              alt=""
              width={80}
              height={60}
              className="w-24 h-auto opacity-10 absolute -left-4 -bottom-4 pointer-events-none select-none"
            />
          </div>
        )}

        <div className="pt-3 border-t border-[#ECE6DD]">
          <div
            className={`flex items-center rounded-md p-1 ${
              isCollapsed ? "justify-center" : "gap-3"
            }`}
          >
            <Image
              src="/favicon.ico"
              alt="Profile picture"
              width={36}
              height={36}
              className="rounded-full object-cover shrink-0"
            />
            {!isCollapsed && (
              <div className="min-w-0">
                <p className="text-[#4A2316] font-bold text-sm truncate">
                  John Doe
                </p>
                <p className="text-[#8E8077] text-xs font-medium">Level 5</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}

// "use client";

// import React, { useState } from "react";
// import { usePathname } from "next/navigation";
// import Image from "next/image";
// import Lotus from "../../../public/lotus.svg";
// import Link from "next/link";
// import {
//   PanelLeftClose,
//   PanelLeftOpen,
//   House,
//   Trophy,
//   BookOpen,
//   ListSortDescending,
//   BookmarkCheck,
//   Podium,
// } from "lucide-react";

// export default function SideBar() {
//   const pathname = usePathname();
//   const [isCollapsed, setIsCollapsed] = useState(false);

//   const navItems = [
//     { label: "Home", href: "/wisdom-quiz" , icon: <House /> },
//     { label: "My Progress", href: "/wisdom-quiz/my-progress" , icon: <Trophy /> },
//     { label: "All Books", href: "/wisdom-quiz/books" , icon: <BookOpen /> },
//     { label: "Categories", href: "/wisdom-quiz/categories" , icon: <ListSortDescending /> },
//     { label: "Bookmarks", href: "/wisdom-quiz/bookmarks" , icon: <BookmarkCheck /> },
//     { label: "Leaderboard", href: "/wisdom-quiz/leaderboard" , icon: <Podium /> },
//   ];

//   return (
//     <aside
//       className={`h-full bg-white border-r border-[#ECE6DD] flex flex-col justify-between p-5 select-none transition-all duration-300 relative ${
//         isCollapsed ? "w-20" : "w-64 lg:w-72"
//       } hidden md:flex`}
//     >
//       {/* Top Section: Logo, Collapse Button & Nav */}
//       <div>
//         <div className="flex items-center justify-between mb-6">
//           <Link
//             href="/wisdom-quiz"
//             className={`flex items-center gap-2 cursor-pointer focus:outline-none ${isCollapsed ? "hidden" : "flex"}`}
//           >
//             <Image
//               src="/favicon.ico"
//               alt="Logo"
//               width={40}
//               height={40}
//               className="rounded-full object-cover"
//             />
//             <h2 className="text-xl font-bold text-[#2B211C]">Wisdom Quiz</h2>
//           </Link>

//           {/* Collapse / Expand Toggle Button */}
//           <button
//             onClick={() => setIsCollapsed(!isCollapsed)}
//             className="p-2 rounded-md text-[#55473F] hover:bg-[#F8F4EE] hover:text-[#4A2316] transition-colors cursor-pointer ml-auto"
//             title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
//             type="button"
//           >
//             {isCollapsed ? (
//               <PanelLeftOpen className="w-5 h-5" />
//             ) : (
//               <PanelLeftClose className="w-5 h-5" />
//             )}
//           </button>
//         </div>

//         {/* Navigation Links */}
//         <nav>
//           <ul className="flex flex-col gap-2">
//             {navItems.map((item) => {
//               const isActive = pathname === item.href;
//               return (
//                 <li key={item.href}>
//                   <Link
//                     href={item.href}
//                     title={item.label}
//                     className={`flex justify-center items-center gap-3 px-3.5 py-2.5 rounded-md text-sm font-medium transition-colors ${
//                       isActive
//                         ? "bg-[#FFF1DD] text-[#4A2316]"
//                         : "text-[#55473F] hover:bg-[#F8F4EE] hover:text-[#4A2316]"
//                     }`}
//                   >
//                     {/* Optional: You can map icons here if desired, or keep text */}
//                     <span
//                       className={`${isCollapsed ? "mx-auto  " : ""}`}
//                     >
//                       {isCollapsed ? item.icon : item.label}
//                     </span>
//                   </Link>
//                 </li>
//               );
//             })}
//           </ul>
//         </nav>
//       </div>

//       {/* Bottom Section: Quote Card & User Profile Footer */}
//       <div className="space-y-4 pt-4">
//         {/* Quote Card (Hidden when collapsed for clean layout) */}
//         {!isCollapsed && (
//           <div className="relative overflow-hidden bg-[#FFFBF5] border border-[#EFE8E1] hover:border-[#F6B73C] transition-colors p-4 rounded-xl shadow-xs text-center cursor-pointer">
//             <p className="text-[#55473F] text-xs lg:text-sm leading-relaxed relative z-10 italic">
//               &ldquo;The more you know, the more you realise how little you
//               know.&rdquo;
//               <span className="block text-[#8E8077] text-xs font-semibold mt-1 not-italic">
//                 — Socrates
//               </span>
//             </p>
//             <Image
//               src={Lotus}
//               alt="Lotus"
//               width={80}
//               height={60}
//               className="w-24 opacity-10 absolute -left-4 -bottom-4 pointer-events-none select-none"
//             />
//           </div>
//         )}

//         {/* User Profile Footer */}
//         <div className="pt-3 border-t border-[#ECE6DD]">
//           <div
//             className={`flex items-center ${isCollapsed ? "justify-center" : "gap-3"} cursor-pointer p-1 rounded-md hover:bg-[#F8F4EE] transition-colors`}
//           >
//             <Image
//               src="/favicon.ico"
//               alt="Profile Picture"
//               width={38}
//               height={38}
//               className="rounded-full object-cover shrink-0"
//             />
//             {!isCollapsed && (
//               <div>
//                 <p className="text-[#4A2316] font-bold text-sm">John Doe</p>
//                 <p className="text-[#8E8077] text-xs font-medium">Level 5</p>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </aside>
//   );
// }
