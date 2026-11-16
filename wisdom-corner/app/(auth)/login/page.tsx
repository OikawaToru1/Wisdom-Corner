"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  User,
  Flame,
  BookOpen,
  Trophy,
} from "lucide-react";
import { useAuth } from "@/lib/context/AuthContext";
import Lotus from "../../../public/lotus.svg";

export default function Login() {
  const router = useRouter();
  const { setUserSession } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username: username.trim(), password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message ||
            data.error ||
            "Login failed. Please check your credentials.",
        );
      }

      setUserSession(data.user, data.accessToken);
      router.push("/wisdom-quiz");
      router.refresh();
    } catch (err: any) {
      console.error("Error during login:", err);
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FCFAF7] text-[#2B211C] flex flex-col justify-between px-4 py-6 sm:px-6 lg:px-8">
      {/* Top Bar */}
      <div className="max-w-5xl w-full mx-auto flex items-center justify-between">
        <Link
          href="/wisdom-quiz"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#55473F] hover:text-[#4A2316] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Wisdom Quiz
        </Link>

        <Link href="/wisdom-quiz" className="flex items-center gap-2">
          <Image
            src="/favicon.ico"
            alt="Wisdom Quiz Logo"
            width={28}
            height={28}
            className="rounded-full object-cover"
          />
          <span className="font-bold text-sm text-[#2B211C]">Wisdom Quiz</span>
        </Link>
      </div>

      {/* Main Split Card */}
      <div className="max-w-5xl w-full mx-auto my-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#ECE6DD] rounded-3xl overflow-hidden shadow-xs">
          {/* Left Sanctuary Panel (Desktop) */}
          <div className="hidden lg:flex lg:col-span-5 bg-[#FFFBF5] border-r border-[#ECE6DD] p-8 flex-col justify-between relative overflow-hidden">
            <div className="space-y-4 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF1DD] border border-[#F6B73C]/40 text-[#4A2316] text-xs font-semibold">
                <Image src={Lotus} alt="" width={16} height={14} />
                Wisdom Corner Sanctuary
              </div>

              <h2 className="text-2xl font-serif font-bold text-[#2B211C] leading-snug">
                Continue your journey through timeless wisdom.
              </h2>

              <p className="text-sm text-[#55473F] leading-relaxed">
                Sign in to keep your chapter milestones, daily reading streaks,
                and quiz scores synced across sessions.
              </p>

              <ul className="space-y-3 pt-3 text-xs font-medium text-[#55473F]">
                <li className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-[#FFF1DD] text-[#4A2316] flex items-center justify-center shrink-0">
                    <BookOpen className="w-3.5 h-3.5" />
                  </span>
                  Track chapter-by-chapter quiz mastery
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-[#FFF1DD] text-[#4A2316] flex items-center justify-center shrink-0">
                    <Flame className="w-3.5 h-3.5 text-[#F6B73C]" />
                  </span>
                  Maintain your daily study streak
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-[#FFF1DD] text-[#4A2316] flex items-center justify-center shrink-0">
                    <Trophy className="w-3.5 h-3.5" />
                  </span>
                  Climb the community leaderboard
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-[#ECE6DD]/80 relative z-10">
              <p className="text-xs italic text-[#55473F] leading-relaxed">
                &ldquo;Real knowledge means to know oneself and one&rsquo;s
                relationship with God.&rdquo;
              </p>
              <p className="text-[11px] font-semibold text-[#8E8077] mt-1">
                — Śrīla Prabhupāda
              </p>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
            <div className="max-w-md w-full mx-auto">
              <div className="mb-6">
                <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2B211C]">
                  Welcome back
                </h1>
                <p className="text-sm text-[#8E8077] mt-1">
                  Enter your credentials to access your account.
                </p>
              </div>

              {error && (
                <div className="mb-5 p-3.5 text-xs sm:text-sm text-rose-700 bg-rose-50 rounded-xl border border-rose-200">
                  {error}
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label
                    className="block text-xs font-bold text-[#2B211C] mb-1.5"
                    htmlFor="username"
                  >
                    Username
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#8E8077] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="username"
                      type="text"
                      autoComplete="username"
                      placeholder="Enter your username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#ECE6DD] bg-[#FCFAF7] text-sm text-[#2B211C] placeholder-[#B4A89F] focus:outline-none focus:border-[#F6B73C] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      className="block text-xs font-bold text-[#2B211C]"
                      htmlFor="password"
                    >
                      Password
                    </label>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#8E8077] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-[#ECE6DD] bg-[#FCFAF7] text-sm text-[#2B211C] placeholder-[#B4A89F] focus:outline-none focus:border-[#F6B73C] focus:bg-white transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8E8077] hover:text-[#2B211C] cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-2 bg-[#4A2316] hover:bg-[#5D2E1D] text-white text-sm font-semibold py-2.5 px-4 rounded-xl transition-colors disabled:opacity-50 cursor-pointer shadow-xs"
                >
                  {loading ? "Signing In..." : "Sign In"}
                </button>
              </form>

              {/* Register Link */}
              <div className="mt-6 pt-5 border-t border-[#ECE6DD] text-center">
                <p className="text-xs sm:text-sm text-[#55473F]">
                  Don&rsquo;t have an account?{" "}
                  <Link
                    href="/register"
                    className="font-bold text-[#4A2316] hover:text-[#5D2E1D] underline underline-offset-4"
                  >
                    Create an account
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Footer */}
      <p className="text-center text-xs text-[#8E8077]">
        Wisdom Corner · Sacred Texts &amp; Interactive Chapter Quizzes
      </p>
    </div>
  );
}
