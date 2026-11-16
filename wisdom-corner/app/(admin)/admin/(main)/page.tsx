"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Users,
  BookOpen,
  ScrollText,
  BookPlus,
  Search,
  RefreshCw,
  Shield,
  Mail,
  Layers,
} from "lucide-react";
import AdminSidebar from "@/components/admin/AdminSideBar";

type ActiveTab = "users" | "books" | "slokas";

interface AdminUser {
  _id?: string;
  id?: string;
  username?: string;
  name?: string;
  email?: string;
  role?: string;
  createdAt?: string;
}

interface AdminBook {
  _id?: string;
  id?: string;
  title: string;
  author?: string;
  category?: string;
  image?: string;
  chapters?: unknown[];
}

interface AdminSloka {
  _id?: string;
  id?: string;
  book?: string;
  scripture?: string;
  chapter?: number | string;
  verse?: number | string;
  slokaNumber?: string;
  sanskrit?: string;
  translation?: string;
  theme?: string;
}

function extractArray<T>(json: any, keys: string[]): T[] {
  if (Array.isArray(json)) return json;
  if (!json || typeof json !== "object") return [];
  for (const key of keys) {
    if (Array.isArray(json[key])) return json[key];
    if (json.data && Array.isArray(json.data[key])) return json.data[key];
  }
  if (Array.isArray(json.data)) return json.data;
  return [];
}

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("users");
  const [searchQuery, setSearchQuery] = useState("");

  const [users, setUsers] = useState<AdminUser[]>([]);
  const [books, setBooks] = useState<AdminBook[]>([]);
  const [slokas, setSlokas] = useState<AdminSloka[]>([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchDashboardData = async (isManualRefresh = false) => {
    try {
      if (isManualRefresh) setRefreshing(true);
      else setLoading(true);

      const safeFetch = async (url: string) => {
        try {
          const res = await fetch(url);
          const contentType = res.headers.get("content-type") ?? "";
          if (!res.ok || !contentType.includes("application/json")) return null;
          return await res.json();
        } catch {
          return null;
        }
      };

      const [usersJson, booksJson, slokasJson] = await Promise.all([
        safeFetch("/api/users"),
        safeFetch("/api/books/all"),
        safeFetch("/api/slokas"),
      ]);

      setUsers(extractArray<AdminUser>(usersJson, ["users"]));
      setBooks(extractArray<AdminBook>(booksJson, ["books"]));
      setSlokas(extractArray<AdminSloka>(slokasJson, ["slokas", "verses"]));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const q = searchQuery.trim().toLowerCase();

  const filteredUsers = useMemo(() => {
    if (!q) return users;
    return users.filter(
      (u) =>
        (u.username ?? "").toLowerCase().includes(q) ||
        (u.name ?? "").toLowerCase().includes(q) ||
        (u.email ?? "").toLowerCase().includes(q) ||
        (u.role ?? "").toLowerCase().includes(q),
    );
  }, [users, q]);

  const filteredBooks = useMemo(() => {
    if (!q) return books;
    return books.filter(
      (b) =>
        (b.title ?? "").toLowerCase().includes(q) ||
        (b.author ?? "").toLowerCase().includes(q) ||
        (b.category ?? "").toLowerCase().includes(q),
    );
  }, [books, q]);

  const filteredSlokas = useMemo(() => {
    if (!q) return slokas;
    return slokas.filter(
      (s) =>
        (s.book ?? s.scripture ?? "").toLowerCase().includes(q) ||
        (s.translation ?? "").toLowerCase().includes(q) ||
        (s.sanskrit ?? "").toLowerCase().includes(q) ||
        String(s.chapter ?? "").includes(q) ||
        String(s.verse ?? s.slokaNumber ?? "").includes(q),
    );
  }, [slokas, q]);

  return (
    <div className="min-h-screen bg-[#FCFAF7] text-[#2B211C] flex flex-col md:flex-row">
     

      {/* Main Content */}
      <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Header & Quick Upload Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2B211C]">
                Admin Dashboard
              </h1>
              <p className="text-sm text-[#8E8077] mt-1">
                Overview of registered devotees, published books, and sacred
                ślokas.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => fetchDashboardData(true)}
                disabled={refreshing}
                title="Refresh data"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#ECE6DD] bg-white hover:bg-[#FFFBF5] px-3.5 py-2 text-xs font-semibold text-[#55473F] transition-colors cursor-pointer disabled:opacity-50"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`}
                />
                Refresh
              </button>

              <Link
                href="/admin/upload/books"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#4A2316] hover:bg-[#5D2E1D] text-white px-4 py-2 text-xs font-semibold transition-colors shadow-xs"
              >
                <BookPlus className="w-3.5 h-3.5" />
                Upload Book
              </Link>

              <Link
                href="/admin/upload/slokas"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#F6B73C] hover:bg-[#F6B73C]/85 text-[#2B211C] px-4 py-2 text-xs font-semibold transition-colors shadow-xs"
              >
                <ScrollText className="w-3.5 h-3.5" />
                Upload Sloka
              </Link>
            </div>
          </div>

          {/* 3 Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button
              type="button"
              onClick={() => setActiveTab("users")}
              className={`text-left rounded-2xl border p-5 transition-all cursor-pointer ${
                activeTab === "users"
                  ? "bg-[#FFFBF5] border-[#F6B73C] shadow-xs"
                  : "bg-white border-[#ECE6DD] hover:border-[#F6B73C]/60"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#8E8077]">
                  Total Users
                </span>
                <span className="w-9 h-9 rounded-xl bg-[#FFF1DD] text-[#4A2316] flex items-center justify-center">
                  <Users className="w-4 h-4" />
                </span>
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-[#2B211C] mt-3 tabular-nums">
                {loading ? "—" : users.length}
              </p>
              <p className="text-xs text-[#8E8077] mt-1">
                Registered accounts in MongoDB
              </p>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("books")}
              className={`text-left rounded-2xl border p-5 transition-all cursor-pointer ${
                activeTab === "books"
                  ? "bg-[#FFFBF5] border-[#F6B73C] shadow-xs"
                  : "bg-white border-[#ECE6DD] hover:border-[#F6B73C]/60"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#8E8077]">
                  Total Books
                </span>
                <span className="w-9 h-9 rounded-xl bg-[#FFF1DD] text-[#4A2316] flex items-center justify-center">
                  <BookOpen className="w-4 h-4" />
                </span>
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-[#2B211C] mt-3 tabular-nums">
                {loading ? "—" : books.length}
              </p>
              <p className="text-xs text-[#8E8077] mt-1">
                Quiz books &amp; chapter collections
              </p>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("slokas")}
              className={`text-left rounded-2xl border p-5 transition-all cursor-pointer ${
                activeTab === "slokas"
                  ? "bg-[#FFFBF5] border-[#F6B73C] shadow-xs"
                  : "bg-white border-[#ECE6DD] hover:border-[#F6B73C]/60"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#8E8077]">
                  Total Ślokas
                </span>
                <span className="w-9 h-9 rounded-xl bg-[#FFF1DD] text-[#4A2316] flex items-center justify-center">
                  <ScrollText className="w-4 h-4" />
                </span>
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-[#2B211C] mt-3 tabular-nums">
                {loading ? "—" : slokas.length}
              </p>
              <p className="text-xs text-[#8E8077] mt-1">
                Verses in scripture library
              </p>
            </button>
          </div>

          {/* Directory Panel */}
          <div className="bg-white border border-[#ECE6DD] rounded-2xl overflow-hidden shadow-xs">
            {/* Toolbar */}
            <div className="p-4 sm:px-6 border-b border-[#ECE6DD] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              {/* Tabs */}
              <div className="inline-flex rounded-xl bg-[#FCFAF7] border border-[#ECE6DD] p-1 self-start">
                {(
                  [
                    { key: "users", label: "Users", count: users.length },
                    { key: "books", label: "Books", count: books.length },
                    { key: "slokas", label: "Ślokas", count: slokas.length },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                      activeTab === tab.key
                        ? "bg-[#4A2316] text-white"
                        : "text-[#55473F] hover:text-[#2B211C]"
                    }`}
                  >
                    {tab.label}
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                        activeTab === tab.key
                          ? "bg-white/20 text-white"
                          : "bg-[#ECE6DD]/70 text-[#55473F]"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                ))}
              </div>

              {/* Search Filter */}
              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-[#8E8077] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`Filter ${activeTab}...`}
                  className="w-full pl-8 pr-3 py-2 rounded-xl border border-[#ECE6DD] bg-[#FCFAF7] text-xs text-[#2B211C] placeholder-[#B4A89F] focus:outline-none focus:border-[#F6B73C] focus:bg-white transition-colors"
                />
              </div>
            </div>

            {/* Content Area */}
            {loading ? (
              <div className="p-8 space-y-3">
                {[1, 2, 3, 4].map((n) => (
                  <div
                    key={n}
                    className="h-12 rounded-xl bg-[#FCFAF7] border border-[#ECE6DD]/60 animate-pulse"
                  />
                ))}
              </div>
            ) : activeTab === "users" ? (
              filteredUsers.length === 0 ? (
                <EmptyState
                  title="No users found"
                  subtitle="Registered users from your database will appear here."
                />
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#ECE6DD] bg-[#FCFAF7] text-[11px] font-bold uppercase tracking-wider text-[#8E8077]">
                        <th className="py-3 px-6">User</th>
                        <th className="py-3 px-6">Email</th>
                        <th className="py-3 px-6">Role</th>
                        <th className="py-3 px-6">Joined</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#ECE6DD]/70 text-sm">
                      {filteredUsers.map((u, idx) => {
                        const label = u.username || u.name || "User";
                        return (
                          <tr
                            key={u._id ?? u.id ?? `user-${idx}`}
                            className="hover:bg-[#FFFBF5] transition-colors"
                          >
                            <td className="py-3.5 px-6">
                              <div className="flex items-center gap-3">
                                <span className="w-8 h-8 rounded-full bg-[#FFF1DD] border border-[#F6B73C]/40 text-[#4A2316] text-xs font-bold flex items-center justify-center uppercase shrink-0">
                                  {label.slice(0, 2)}
                                </span>
                                <span className="font-semibold text-[#2B211C]">
                                  {label}
                                </span>
                              </div>
                            </td>
                            <td className="py-3.5 px-6 text-xs sm:text-sm text-[#55473F]">
                              <span className="inline-flex items-center gap-1.5">
                                <Mail className="w-3.5 h-3.5 text-[#8E8077]" />
                                {u.email || "—"}
                              </span>
                            </td>
                            <td className="py-3.5 px-6">
                              <span
                                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                                  u.role === "admin"
                                    ? "bg-[#FFF1DD] text-[#4A2316] border border-[#F6B73C]/50"
                                    : "bg-[#FCFAF7] text-[#55473F] border border-[#ECE6DD]"
                                }`}
                              >
                                <Shield className="w-3 h-3" />
                                {u.role || "user"}
                              </span>
                            </td>
                            <td className="py-3.5 px-6 text-xs text-[#8E8077]">
                              {u.createdAt
                                ? new Date(u.createdAt).toLocaleDateString()
                                : "—"}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )
            ) : activeTab === "books" ? (
              filteredBooks.length === 0 ? (
                <EmptyState
                  title="No books found"
                  subtitle="Upload a book to add it to the Wisdom Quiz catalog."
                  actionLabel="Upload Book"
                  actionHref="/admin/upload/books"
                />
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#ECE6DD] bg-[#FCFAF7] text-[11px] font-bold uppercase tracking-wider text-[#8E8077]">
                        <th className="py-3 px-6">Book</th>
                        <th className="py-3 px-6">Author</th>
                        <th className="py-3 px-6">Category</th>
                        <th className="py-3 px-6">Chapters</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#ECE6DD]/70 text-sm">
                      {filteredBooks.map((b, idx) => {
                        const bookId = b._id ?? b.id;
                        return (
                          <tr
                            key={bookId ?? `book-${idx}`}
                            className="hover:bg-[#FFFBF5] transition-colors"
                          >
                            <td className="py-3.5 px-6">
                              <div className="flex items-center gap-3">
                                <div className="relative w-9 h-12 rounded-md overflow-hidden border border-[#ECE6DD] bg-[#FCFAF7] shrink-0">
                                  <Image
                                    src={b.image || "/perfectQuestion.jpg"}
                                    alt={b.title}
                                    fill
                                    sizes="36px"
                                    className="object-contain p-0.5"
                                  />
                                </div>
                                {bookId ? (
                                  <Link
                                    href={`/wisdom-quiz/books/${bookId}`}
                                    className="font-semibold text-[#2B211C] hover:text-[#4A2316] hover:underline"
                                  >
                                    {b.title}
                                  </Link>
                                ) : (
                                  <span className="font-semibold text-[#2B211C]">
                                    {b.title}
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="py-3.5 px-6 text-xs sm:text-sm text-[#55473F]">
                              {b.author || "—"}
                            </td>
                            <td className="py-3.5 px-6">
                              {b.category ? (
                                <span className="px-2.5 py-0.5 rounded-full bg-[#FFF1DD] text-[#4A2316] text-xs font-medium">
                                  {b.category}
                                </span>
                              ) : (
                                <span className="text-xs text-[#8E8077]">
                                  —
                                </span>
                              )}
                            </td>
                            <td className="py-3.5 px-6 text-xs font-semibold text-[#55473F]">
                              <span className="inline-flex items-center gap-1.5">
                                <Layers className="w-3.5 h-3.5 text-[#F6B73C]" />
                                {Array.isArray(b.chapters)
                                  ? `${b.chapters.length} chapters`
                                  : "0 chapters"}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )
            ) : filteredSlokas.length === 0 ? (
              <EmptyState
                title="No ślokas found"
                subtitle="Upload verses to populate your scripture reader."
                actionLabel="Upload Sloka"
                actionHref="/admin/upload/slokas"
              />
            ) : (
              <div className="divide-y divide-[#ECE6DD]/70">
                {filteredSlokas.map((s, idx) => {
                  const refLabel =
                    s.slokaNumber ||
                    [
                      s.book || s.scripture,
                      s.chapter ? `Ch. ${s.chapter}` : null,
                      s.verse ? `V. ${s.verse}` : null,
                    ]
                      .filter(Boolean)
                      .join(" · ") ||
                    "Śloka";

                  return (
                    <div
                      key={s._id ?? s.id ?? `sloka-${idx}`}
                      className="p-4 sm:px-6 hover:bg-[#FFFBF5] transition-colors space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4A2316]">
                          <ScrollText className="w-3.5 h-3.5 text-[#F6B73C]" />
                          {refLabel}
                        </span>
                        {s.theme && (
                          <span className="px-2.5 py-0.5 rounded-full bg-[#FCFAF7] border border-[#ECE6DD] text-[11px] font-medium text-[#55473F]">
                            {s.theme}
                          </span>
                        )}
                      </div>

                      {s.sanskrit && (
                        <p className="text-xs sm:text-sm font-serif text-[#2B211C] line-clamp-2">
                          {s.sanskrit}
                        </p>
                      )}

                      {s.translation && (
                        <p className="text-xs text-[#55473F] line-clamp-2">
                          {s.translation}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

function EmptyState({
  title,
  subtitle,
  actionLabel,
  actionHref,
}: {
  title: string;
  subtitle: string;
  actionLabel?: string;
  actionHref?: string;
}) {
  return (
    <div className="py-12 px-4 text-center space-y-2">
      <p className="text-sm font-bold text-[#2B211C]">{title}</p>
      <p className="text-xs text-[#8E8077] max-w-sm mx-auto">{subtitle}</p>
      {actionLabel && actionHref && (
        <div className="pt-2">
          <Link
            href={actionHref}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#4A2316] hover:bg-[#5D2E1D] text-white px-4 py-2 text-xs font-semibold transition-colors"
          >
            {actionLabel}
          </Link>
        </div>
      )}
    </div>
  );
}
