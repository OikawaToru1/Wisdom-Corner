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
  Mail,
  User,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import Lotus from "../../../public/lotus.svg";

export default function Register() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username.trim(),
          email: email.trim(),
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || data.error || "Registration failed");
      }

      router.push("/login?registered=1");
    } catch (err: any) {
      console.error("Error during registration:", err);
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
          <div className="hidden lg:flex lg:col-span-5 bg-[#FFFBF5] border-r border-[#ECE6DD] p-8 flex-col justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF1DD] border border-[#F6B73C]/40 text-[#4A2316] text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-[#F6B73C]" />
                Begin Your Study
              </div>

              <h2 className="text-2xl font-serif font-bold text-[#2B211C] leading-snug">
                Create your free Wisdom Quiz profile.
              </h2>

              <p className="text-sm text-[#55473F] leading-relaxed">
                Build a daily habit of reading and reflecting on timeless Vedic
                texts—one chapter at a time.
              </p>

              <ul className="space-y-2.5 pt-3 text-xs font-medium text-[#55473F]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#4A2316] shrink-0" />
                  Personal progress &amp; chapter completion history
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#4A2316] shrink-0" />
                  Daily reading streak tracking
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#4A2316] shrink-0" />
                  Reserve your username on the leaderboard
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-[#ECE6DD]/80 flex items-center gap-3">
              <Image
                src={Lotus}
                alt=""
                width={32}
                height={26}
                className="opacity-60 shrink-0"
              />
              <div>
                <p className="text-xs italic text-[#55473F]">
                  &ldquo;One step forward in spiritual life is never
                  lost.&rdquo;
                </p>
                <p className="text-[11px] font-semibold text-[#8E8077] mt-0.5">
                  — Śrīla Prabhupāda
                </p>
              </div>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
            <div className="max-w-md w-full mx-auto">
              <div className="mb-6">
                <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#2B211C]">
                  Create an account
                </h1>
                <p className="text-sm text-[#8E8077] mt-1">
                  Join Wisdom Quiz to save your progress and streaks.
                </p>
              </div>

              {error && (
                <div className="mb-5 p-3.5 text-xs sm:text-sm text-rose-700 bg-rose-50 rounded-xl border border-rose-200">
                  {error}
                </div>
              )}

              <form onSubmit={handleRegister} className="space-y-4">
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
                      placeholder="Choose a username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#ECE6DD] bg-[#FCFAF7] text-sm text-[#2B211C] placeholder-[#B4A89F] focus:outline-none focus:border-[#F6B73C] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    className="block text-xs font-bold text-[#2B211C] mb-1.5"
                    htmlFor="email"
                  >
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#8E8077] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#ECE6DD] bg-[#FCFAF7] text-sm text-[#2B211C] placeholder-[#B4A89F] focus:outline-none focus:border-[#F6B73C] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      className="block text-xs font-bold text-[#2B211C] mb-1.5"
                      htmlFor="password"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-[#8E8077] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder="Min. 6 chars"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-[#ECE6DD] bg-[#FCFAF7] text-sm text-[#2B211C] placeholder-[#B4A89F] focus:outline-none focus:border-[#F6B73C] focus:bg-white transition-colors"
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

                  <div>
                    <label
                      className="block text-xs font-bold text-[#2B211C] mb-1.5"
                      htmlFor="confirm-password"
                    >
                      Confirm Password
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-[#8E8077] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="confirm-password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder="Repeat password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#ECE6DD] bg-[#FCFAF7] text-sm text-[#2B211C] placeholder-[#B4A89F] focus:outline-none focus:border-[#F6B73C] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-2 bg-[#4A2316] hover:bg-[#5D2E1D] text-white text-sm font-semibold py-2.5 px-4 rounded-xl transition-colors disabled:opacity-50 cursor-pointer shadow-xs"
                >
                  {loading ? "Creating Account..." : "Create Account"}
                </button>
              </form>

              {/* Login Link */}
              <div className="mt-6 pt-5 border-t border-[#ECE6DD] text-center">
                <p className="text-xs sm:text-sm text-[#55473F]">
                  Already have an account?{" "}
                  <Link
                    href="/login"
                    className="font-bold text-[#4A2316] hover:text-[#5D2E1D] underline underline-offset-4"
                  >
                    Sign in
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
