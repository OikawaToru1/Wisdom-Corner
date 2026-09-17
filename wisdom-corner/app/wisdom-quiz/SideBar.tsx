"use client";

import React,{useState} from "react";
import {usePathname} from "next/navigation";
import Image from "next/image";
import Lotus from "../../public/lotus.svg";
import Link from "next/link";
import Book from "@/app/wisdom-quiz/books/page"

export default function SideBar() {
  const pathname = usePathname();
  return (
    <div className=" h-screen bg=red border-r border-[#ECE6DD] w-full hidden md:flex flex-col justify-between p-4">
      <Link href="/">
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
      </Link>

      <div>
        <ul className="flex flex-col gap-4 p-4 cursor-pointer">
          <li className={` ${pathname === '/wisdom-quiz' ? 'bg-[#FFF1DD] text-[#4A2316]' : 'hover:bg-[#F8F4EE] hover:text-[#4A2316]'}  text-md p-2 ml-1 rounded-md  text-[#4A2316]`}>
            Home
          </li>
          <li className={` ${pathname === '/my-progress' ? 'bg-[#FFF1DD] text-[#4A2316]' : 'hover:bg-[#F8F4EE] hover:text-[#4A2316]'}  text-md text-[#55473F] p-2 ml-1 rounded-md`}>
            <Link href="/wisdom-quiz/my-progress">My Progress</Link>
          </li>
          <li className={` ${pathname === '/all-books' ? 'bg-[#FFF1DD] text-[#4A2316]' : 'hover:bg-[#F8F4EE] hover:text-[#4A2316]'}  text-md p-2 ml-1 rounded-md`}>
            <Link href="/wisdom-quiz/books">All Books</Link>
          </li>
          <li className={` ${pathname === '/categories' ? 'bg-[#FFF1DD] text-[#4A2316]' : 'hover:bg-[#F8F4EE] hover:text-[#4A2316]'}  text-md p-2 ml-1 rounded-md`}>
            <Link href="/wisdom-quiz/categories">Categories</Link>
          </li>
          <li className={` ${pathname === '/bookmarks' ? 'bg-[#FFF1DD] text-[#4A2316]' : 'hover:bg-[#F8F4EE] hover:text-[#4A2316]'}  text-md p-2 ml-1 rounded-md`}>
            <Link href="/wisdom-quiz/bookmarks">Bookmarks</Link>
          </li>
          <li className={` ${pathname === '/leaderboard' ? 'bg-[#FFF1DD] text-[#4A2316]' : 'hover:bg-[#F8F4EE] hover:text-[#4A2316]'}  text-md p-2 ml-1 rounded-md`}>
            <Link href="/wisdom-quiz/leaderboard">Leaderboard</Link>
          </li>
        </ul>
      </div>
      <div className="relative h-60 bg-[#FFFBF5] border border-[#EFE8E1] shadow-[rgba(70,45,20,0.08)] hover:border-[#F6B73C] w-full  text-center p-4 rounded-md cursor-pointer ">
        <p className="text-[#55473F] text-base md:text-lg lg:text-lg p-4 z-100">
          The more you know, the more you realise how little you know.
          <br />
          <span className="text-[#8E8077] text-base md:text-sm " >-Socrates</span>
        </p>
        <Image
          src={Lotus}
          alt="Lotus"
          width={100}
          height={80}
          className=" w-28 opacity-5 absolute hidden md:block md:left-2 md:bottom-0 pointer-events-none select-none"
        />
      </div>

      <div className=" bottom-0 w-full p-4 cursor-pointer">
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
            <p className="text-[#8E8077] text-sm">Level 5</p>
          </div>
        </div>
      </div>
    </div>
  );
}
