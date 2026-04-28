"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { validateCredentials } from "@/lib/users";

const STORAGE_KEY = "semar_user";
const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);
  const [hydrated, setHydrated] = useState(false);

  // Rehydrate dari localStorage setelah mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {}
    setHydrated(true);
  }, []);

  /**
   * login(email, password) → { ok: true, user } | { ok: false, error: string }
   *
   * Jika credentials valid, simpan user ke state & localStorage.
   * Field `password` tidak pernah disimpan.
   */
  const login = (email, password) => {
    const validated = validateCredentials(email, password);
    if (!validated) {
      return { ok: false, error: "Email atau password salah." };
    }
    const u = { ...validated, loggedInAt: Date.now() };
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(u)); } catch {}
    setUser(u);
    return { ok: true, user: u };
  };

  const logout = () => {
    try { window.localStorage.removeItem(STORAGE_KEY); } catch {}
    setUser(null);
  };

  /** Shorthand: apakah user yang login adalah admin? */
  const isAdmin = user?.role === "admin";

  return (
    <AuthCtx.Provider value={{ user, hydrated, login, logout, isAdmin }}>
      {children}
    </AuthCtx.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthCtx);
  if (!ctx) return {
    user: null, hydrated: false,
    login: () => ({ ok: false, error: "No provider" }),
    logout: () => {},
    isAdmin: false,
  };
  return ctx;
}
