"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Eye, EyeOff, Lock, User, Sparkles } from "lucide-react";
import { useAuth } from "@/lib/context/AuthContext";

const DEMO_ADMIN = {
  username: "wisdomcorner",
  password: "wisdom12345",
};

export default function DemoLoginPage() {
  const router = useRouter();
  const { setUserSession } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const trimmedUser = username.trim();
    const trimmedPass = password.trim();

    // 1. Demo Admin Credentials Check
    if (
      trimmedUser.toLowerCase() === DEMO_ADMIN.username &&
      trimmedPass === DEMO_ADMIN.password
    ) {
      const demoUser = {
        _id: "demo-admin-001",
        username: "wisdomcorner",
        name: "Wisdom Corner Admin",
        email: "admin@wisdomcorner.app",
        role: "admin",
      };

      setUserSession(demoUser, "demo-admin-token");

      // Set cookies in case middleware or server components check for an auth cookie
      document.cookie =
        "accessToken=demo-admin-token; path=/; max-age=86400; SameSite=Lax";
      document.cookie = "role=admin; path=/; max-age=86400; SameSite=Lax";

      router.replace("/admin");
      router.refresh();
      return;
    }

    // 2. Fallback: Real Backend Login (for DB admin accounts)
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: trimmedUser, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message ||
            data.error ||
            "Invalid credentials. Use wisdomcorner / wisdom12345.",
        );
      }

      setUserSession(data.user, data.accessToken);
      router.replace(data.user?.role === "admin" ? "/admin" : "/wisdom-quiz");
      router.refresh();
    } catch (err: any) {
      setError(
        err.message ||
          "Invalid demo credentials. Use wisdomcorner / wisdom12345.",
      );
      setLoading(false);
    }
  };

  const fillDemoCredentials = () => {
    setUsername(DEMO_ADMIN.username);
    setPassword(DEMO_ADMIN.password);
    setError("");
  };

  return (
    <div className="min-h-screen bg-[#FCFAF7] text-[#2B211C] flex flex-col justify-between px-4 py-6 sm:px-6">
      {/* Top Bar */}
      <div className="max-w-md w-full mx-auto flex items-center justify-between">
        <Link
          href="/wisdom-quiz"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#55473F] hover:text-[#4A2316] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>

        <Link href="/wisdom-quiz" className="flex items-center gap-2">
          <Image
            src="/favicon.ico"
            alt="Wisdom Quiz Logo"
            width={26}
            height={26}
            className="rounded-full object-cover"
          />
          <span className="font-bold text-sm text-[#2B211C]">Wisdom Quiz</span>
        </Link>
      </div>

      {/* Centered Card */}
      <div className="max-w-md w-full mx-auto my-8 bg-white border border-[#ECE6DD] rounded-3xl p-6 sm:p-8 shadow-xs">
        <div className="mb-6">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFF1DD] border border-[#F6B73C]/40 text-[#4A2316] text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#F6B73C]" />
            Demo Admin Access
          </div>
          <h1 className="text-2xl font-serif font-bold text-[#2B211C]">
            Sign In
          </h1>
          <p className="text-xs sm:text-sm text-[#8E8077] mt-1">
            Sign in with the demo administrator account.
          </p>
        </div>

        {/* One-Click Demo Credentials Helper */}
        <div className="mb-5 p-3 rounded-xl bg-[#FFFBF5] border border-[#ECE6DD] flex items-center justify-between gap-3">
          <div className="text-xs text-[#55473F] space-y-0.5">
            <p>
              <span className="text-[#8E8077]">Username:</span>{" "}
              <code className="font-semibold text-[#2B211C]">wisdomcorner</code>
            </p>
            <p>
              <span className="text-[#8E8077]">Password:</span>{" "}
              <code className="font-semibold text-[#2B211C]">wisdom12345</code>
            </p>
          </div>

          <button
            type="button"
            onClick={fillDemoCredentials}
            className="px-3 py-1.5 rounded-lg bg-[#FFF1DD] hover:bg-[#F6B73C]/30 text-[#4A2316] text-xs font-semibold transition-colors cursor-pointer shrink-0"
          >
            Auto-fill
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 text-xs sm:text-sm text-rose-700 bg-rose-50 rounded-xl border border-rose-200">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label
              htmlFor="username"
              className="block text-xs font-bold text-[#2B211C] mb-1.5"
            >
              Username
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#8E8077] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="username"
                type="text"
                autoComplete="username"
                placeholder="wisdomcorner"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#ECE6DD] bg-[#FCFAF7] text-sm text-[#2B211C] placeholder-[#B4A89F] focus:outline-none focus:border-[#F6B73C] focus:bg-white transition-colors"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-xs font-bold text-[#2B211C] mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#8E8077] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="•••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-[#ECE6DD] bg-[#FCFAF7] text-sm text-[#2B211C] placeholder-[#B4A89F] focus:outline-none focus:border-[#F6B73C] focus:bg-white transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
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
            className="w-full mt-2 bg-[#4A2316] hover:bg-[#5D2E1D] text-white text-sm font-semibold py-2.5 px-4 rounded-xl transition-colors disabled:opacity-50 cursor-pointer"
          >
            {loading ? "Signing In..." : "Sign In as Admin"}
          </button>
        </form>
      </div>

      <p className="text-center text-xs text-[#8E8077]">
        Wisdom Corner · Demo Mode
      </p>
    </div>
  );
}
