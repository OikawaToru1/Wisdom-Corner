"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookPlus,
  ScrollText,
  ArrowLeft,
  Menu,
  X,
  ShieldCheck,
} from "lucide-react";

const adminNavItems = [
  {
    label: "Upload Book",
    href: "/admin/upload/books",
    icon: BookPlus,
    exact: false,
  },
  {
    label: "Upload Sloka",
    href: "/admin/upload/slokas",
    icon: ScrollText,
    exact: false,
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const SidebarBody = () => (
    <div className="flex flex-col justify-between h-full">
      {/* Top: Brand + Navigation */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/admin"
            className="flex items-center gap-2.5 focus:outline-none"
          >
            <Image
              src="/favicon.ico"
              alt="Wisdom Corner Logo"
              width={36}
              height={36}
              className="rounded-full object-cover"
            />
            <div>
              <h2 className="text-base font-bold text-[#2B211C] leading-tight">
                Admin Corner
              </h2>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#8E8077]">
                <ShieldCheck className="w-3 h-3 text-[#F6B73C]" />
                Admin Panel
              </span>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="md:hidden p-1.5 rounded-lg text-[#55473F] hover:bg-[#F8F4EE]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="px-3.5 mb-2 text-[11px] font-bold uppercase tracking-wider text-[#8E8077]">
          Management
        </p>

        <nav aria-label="Admin Navigation">
          <ul className="flex flex-col gap-1">
            {adminNavItems.map(({ label, href, icon: Icon, exact }) => {
              const isActive = exact
                ? pathname === href
                : pathname.startsWith(href);

              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#FFF1DD] text-[#4A2316] font-semibold"
                        : "text-[#55473F] hover:bg-[#F8F4EE] hover:text-[#4A2316]"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Bottom: Back to Public App */}
      <div className="pt-4 border-t border-[#ECE6DD]">
        <Link
          href="/wisdom-quiz"
          className="flex items-center justify-center gap-2 w-full rounded-xl border border-[#ECE6DD] bg-[#FCFAF7] hover:bg-[#FFFBF5] hover:border-[#F6B73C] px-3.5 py-2.5 text-xs font-semibold text-[#4A2316] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Wisdom Quiz
        </Link>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="md:hidden sticky top-0 z-30 flex items-center justify-between bg-white border-b border-[#ECE6DD] px-4 py-3">
        <Link href="/admin" className="flex items-center gap-2">
          <Image
            src="/favicon.ico"
            alt="Logo"
            width={28}
            height={28}
            className="rounded-full object-cover"
          />
          <span className="font-bold text-sm text-[#2B211C]">Admin Panel</span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open admin menu"
          className="p-2 rounded-lg border border-[#ECE6DD] text-[#4A2316] hover:bg-[#FCFAF7]"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
          className="md:hidden fixed inset-0 z-40 bg-[#2B211C]/35 backdrop-blur-[1px]"
        />
      )}
      <aside
        className={`md:hidden fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-[#ECE6DD] p-5 shadow-xl transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full pointer-events-none"
        }`}
      >
        <SidebarBody />
      </aside>

      {/* Desktop Sticky Sidebar */}
      <aside className="hidden md:block sticky top-0 h-dvh w-64 shrink-0 bg-white border-r border-[#ECE6DD] p-5 select-none">
        <SidebarBody />
      </aside>
    </>
  );
}
