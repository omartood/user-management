"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import * as authStorage from "@/lib/auth";
import type { AuthUser } from "@/types";

export function useAuth() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(() => authStorage.getUser());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(
    async (email: string, password: string) => {
      setLoading(true);
      setError(null);
      try {
        const result = await api.auth.login({ email, password });
        authStorage.setTokens(result.accessToken, result.refreshToken);
        authStorage.setUser(result.user);
        setUser(result.user);
        router.push("/dashboard");
        router.refresh();
      } catch (e) {
        const msg = e instanceof Error ? e.message : "Login failed";
        setError(msg);
        throw e;
      } finally {
        setLoading(false);
      }
    },
    [router]
  );

  const register = useCallback(
    async (email: string, password: string, name?: string) => {
      setLoading(true);
      setError(null);
      try {
        const result = await api.auth.register({ email, password, name });
        authStorage.setTokens(result.accessToken, result.refreshToken);
        authStorage.setUser(result.user);
        setUser(result.user);
        router.push("/dashboard");
        router.refresh();
      } catch (e) {
        const msg = e instanceof Error ? e.message : "Registration failed";
        setError(msg);
        throw e;
      } finally {
        setLoading(false);
      }
    },
    [router]
  );

  const logout = useCallback(() => {
    const refreshToken = authStorage.getRefreshToken();
    api.auth.logout(refreshToken ?? undefined).catch(() => {});
    authStorage.clearAuth();
    setUser(null);
    router.push("/login");
    router.refresh();
  }, [router]);

  return { user, loading, error, login, register, logout };
}
