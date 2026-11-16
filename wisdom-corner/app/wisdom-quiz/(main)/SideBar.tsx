"use client";

import React, { useEffect, useMemo, useState } from "react";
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
  LogIn,
  LogOut,
} from "lucide-react";
import { useAuth } from "@/lib/context/AuthContext";
import { useBookProgress } from "@/lib/hooks/useBookProgress";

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
  const {
    user,
    loading: authLoading,
    displayName,
    avatarUrl,
    logout,
  } = useAuth();
  const { progressMap } = useBookProgress();

  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const totalCompletedChapters = useMemo(
    () =>
      Object.values(progressMap).reduce(
        (sum, book) => sum + Object.keys(book.completedChapters ?? {}).length,
        0,
      ),
    [progressMap],
  );

  // Level 1 at 0 chapters, advancing 1 level every 3 completed chapters
  const level =
    Math.floor(totalCompletedChapters / 3) + 1 ? "Beginner" : "Intermediate";

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const renderSidebarContent = (collapsed: boolean, onToggle: () => void) => (
    <>
      {/* Top: logo, toggle, nav */}
      <div>
        <div
          className={`flex items-center mb-6 ${
            collapsed ? "justify-center" : "justify-between"
          }`}
        >
          {!collapsed && (
            <Link
              href="/"
              className="flex items-center gap-2 focus:outline-none"
            >
             <FlameMark/>
              <h2 className="text-lg font-bold text-[#2B211C]">
                Wisdom Corner
              </h2>
            </Link>
          )}

          <button
            onClick={onToggle}
            className="p-2 rounded-md text-[#55473F] hover:bg-[#F8F4EE] hover:text-[#4A2316] transition-colors cursor-pointer"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            type="button"
          >
            {collapsed ? (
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
                    title={collapsed ? label : undefined}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-lg py-2.5 text-sm font-medium transition-colors ${
                      collapsed ? "justify-center px-0" : "px-3.5"
                    } ${
                      isActive
                        ? "bg-[#FFF1DD] text-[#4A2316]"
                        : "text-[#55473F] hover:bg-[#F8F4EE] hover:text-[#4A2316]"
                    }`}
                  >
                    <Icon className="w-5 h-5 shrink-0" />
                    {!collapsed && <span className="truncate">{label}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Bottom: Srila Prabhupada quote + user/login footer */}
      <div className="space-y-4 pt-4">
        {!collapsed && (
          <div className="bg-[#FFFBF5] border border-[#EFE8E1] p-4 rounded-xl text-center whitespace-normal space-y-2">
            <Image
              src={Lotus}
              alt=""
              width={36}
              height={28}
              className="w-9 h-auto mx-auto opacity-45 pointer-events-none select-none"
            />
            <p className="text-[#55473F] text-xs lg:text-sm leading-relaxed italic">
              &ldquo;Real knowledge means to know oneself and one&rsquo;s
              relationship with God.&rdquo;
              <span className="block text-[#8E8077] text-xs font-semibold mt-1.5 not-italic">
                — Śrīla Prabhupāda
              </span>
            </p>
          </div>
        )}

        <div className="pt-3 border-t border-[#ECE6DD]">
          {authLoading ? (
            <div
              className={`flex items-center p-1 ${
                collapsed ? "justify-center" : "gap-3"
              }`}
            >
              <div className="w-9 h-9 rounded-full bg-[#FCFAF7] border border-[#ECE6DD] animate-pulse shrink-0" />
              {!collapsed && (
                <div className="space-y-1.5 flex-1">
                  <div className="h-3.5 w-24 rounded bg-[#FCFAF7] animate-pulse" />
                  <div className="h-2.5 w-14 rounded bg-[#FCFAF7] animate-pulse" />
                </div>
              )}
            </div>
          ) : user ? (
            <div
              className={`flex items-center rounded-md p-1 ${
                collapsed ? "justify-center" : "justify-between gap-2"
              }`}
            >
              <Link
                href="/wisdom-quiz/my-progress"
                title={
                  collapsed ? `${displayName} · Level ${level}` : undefined
                }
                className="flex items-center gap-3 min-w-0 group"
              >
                {avatarUrl ? (
                  <Image
                    src={avatarUrl}
                    alt={displayName}
                    width={36}
                    height={36}
                    className="w-9 h-9 rounded-full object-cover border border-[#ECE6DD] shrink-0"
                  />
                ) : (
                  <span className="w-9 h-9 rounded-full bg-[#FFF1DD] border border-[#F6B73C]/40 text-[#4A2316] text-xs font-bold flex items-center justify-center uppercase shrink-0">
                    {displayName.slice(0, 2)}
                  </span>
                )}

                {!collapsed && (
                  <div className="min-w-0">
                    <p className="text-[#4A2316] font-bold text-sm truncate group-hover:underline">
                      {displayName}
                    </p>
                    <p className="text-[#8E8077] text-xs font-medium">
                      {level}
                    </p>
                  </div>
                )}
              </Link>

              {!collapsed && (
                <button
                  type="button"
                  onClick={logout}
                  title="Logout"
                  aria-label="Logout"
                  className="p-2 rounded-lg text-[#8E8077] hover:text-rose-600 hover:bg-rose-50/70 transition-colors cursor-pointer shrink-0"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              )}
            </div>
          ) : collapsed ? (
            <Link
              href="/login"
              title="Sign In"
              aria-label="Sign In"
              className="flex items-center justify-center p-2 rounded-lg bg-[#4A2316] hover:bg-[#5D2E1D] text-white transition-colors"
            >
              <LogIn className="w-4 h-4" />
            </Link>
          ) : (
            <div className="rounded-xl border border-[#ECE6DD] bg-[#FCFAF7] p-3 space-y-2 whitespace-normal">
              <p className="text-xs font-semibold text-[#2B211C]">
                Sign in to sync your wisdom
              </p>
              <Link
                href="/login"
                className="w-full inline-flex items-center justify-center gap-1.5 bg-[#4A2316] hover:bg-[#5D2E1D] text-white text-xs font-semibold py-2 px-3 rounded-lg transition-colors"
              >
                <LogIn className="w-3.5 h-3.5" />
                Sign In / Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile (< 768px): Sticky slim rail that expands into an overlay drawer */}
      <div className="md:hidden sticky top-0 h-dvh shrink-0 z-30">
        <aside className="flex h-full w-[56px] flex-col justify-between bg-white border-r border-[#ECE6DD] p-2 select-none overflow-y-auto overflow-x-hidden whitespace-nowrap">
          {renderSidebarContent(true, () => setMobileOpen(true))}
        </aside>

        {mobileOpen && (
          <div
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-[#2B211C]/35 backdrop-blur-[1px]"
          />
        )}

        <aside
          className={`fixed inset-y-0 left-0 z-50 flex h-dvh w-64 flex-col justify-between bg-white border-r border-[#ECE6DD] p-5 shadow-xl select-none overflow-y-auto whitespace-nowrap transition-transform duration-300 ease-out ${
            mobileOpen
              ? "translate-x-0"
              : "-translate-x-full pointer-events-none"
          }`}
        >
          {renderSidebarContent(false, () => setMobileOpen(false))}
        </aside>
      </div>

      {/* Desktop (>= 768px): Sticky collapsible sidebar */}
      <aside
        className={`hidden md:flex sticky top-0 h-dvh shrink-0 flex-col justify-between bg-white border-r border-[#ECE6DD] select-none overflow-y-auto overflow-x-hidden whitespace-nowrap transition-[width] duration-300 ${
          isCollapsed ? "w-[72px] p-3" : "w-64 lg:w-72 p-5"
        }`}
      >
        {renderSidebarContent(isCollapsed, () => setIsCollapsed(!isCollapsed))}
      </aside>
    </>
  );
}

function FlameMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
      <path
        d="M12 2.5c1.6 3 4 5 3.6 8.4-.3 2.2-1.7 3.6-3.6 3.6s-3.3-1.4-3.6-3.6C8 7.5 10.4 5.5 12 2.5Z"
        fill="#F6B73C"
      />
      <path
        d="M4 15.5c2 3.3 4.8 5 8 5s6-1.7 8-5"
        fill="none"
        stroke="#F6B73C"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}