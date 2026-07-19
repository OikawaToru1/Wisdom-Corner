"use client";

import React from "react";
import Image from "next/image";
import Lotus from "../../public/lotus.svg";
import Link from "next/link";


export default function Header() {
    return (
      <div className="h-screen w-full">
        <div className="flex w-full justify-between p-4">
          <div className="flex-1">
            <input
              className="w-1/2 rounded-md px-2 py-1 h-10 bg-[#FFFFFF] border border-[#ECE6DD] placeholder-[#B4A89F] text-[#2B211C] hover:border-[#F6B73C]"
              placeholder="Search..."
            ></input>
            <button className="ml-2 bg-[#F6B73C] text-[#2B211C] hover:bg-[#F6B73C]/80 px-4 py-2 rounded-md">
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
    );
}