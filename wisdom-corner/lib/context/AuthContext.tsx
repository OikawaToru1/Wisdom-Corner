"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useRouter } from "next/navigation";

export interface AuthUser {
  _id: string;
  username?: string;
  name?: string;
  email: string;
  image?: string;
  avatar?: string;
  role?: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  displayName: string;
  avatarUrl: string | null;
  setUserSession: (user: AuthUser, token?: string) => void;
  refreshUser: () => Promise<void>;
  logout: () => Promise<void>;
}

const STORAGE_KEY = "wisdom_quiz_auth_user_v1";
const TOKEN_KEY = "wisdom_quiz_auth_token_v1";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    try {
      // 1. Hydrate instantly from localStorage if present
      if (typeof window !== "undefined") {
        const cached = window.localStorage.getItem(STORAGE_KEY);
        if (cached) {
          setUser(JSON.parse(cached));
        }
      }

      // 2. Verify with backend /api/auth/me (supports cookie OR Bearer token)
      const token =
        typeof window !== "undefined"
          ? window.localStorage.getItem(TOKEN_KEY)
          : null;

      const res = await fetch("/api/auth/me", {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });

      const contentType = res.headers.get("content-type") ?? "";
      if (res.ok && contentType.includes("application/json")) {
        const json = await res.json();
        const freshUser: AuthUser | null = json.user ?? json.data ?? null;
        if (freshUser) {
          setUser(freshUser);
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(freshUser));
        }
      } else if (res.status === 401) {
        // Cookie/token expired
        setUser(null);
        window.localStorage.removeItem(STORAGE_KEY);
        window.localStorage.removeItem(TOKEN_KEY);
      }
    } catch {
      // Keep cached user if offline or /api/auth/me not created yet
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  // Call this inside your Login page right after successful login response
  const setUserSession = useCallback((nextUser: AuthUser, token?: string) => {
    setUser(nextUser);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
      if (token) {
        window.localStorage.setItem(TOKEN_KEY, token);
      }
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // Ignore if logout endpoint isn't created yet
    }
    setUser(null);
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.removeItem(TOKEN_KEY);
    }
    router.push("/wisdom-quiz");
    router.refresh();
  }, [router]);

  const displayName =
    user?.username || user?.name || user?.email?.split("@")[0] || "Devotee";
  const avatarUrl = user?.image || user?.avatar || null;

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        displayName,
        avatarUrl,
        setUserSession,
        refreshUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return ctx;
}
