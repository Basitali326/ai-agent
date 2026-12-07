"use client";

import React, {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { api, clearToken, getToken, setToken } from "@/lib/api/client";
import { ROLE_COOKIE, SESSION_COOKIE, isRole } from "@/lib/auth/permissions";
import type { AuthResponse, LoginRequest, RegisterRequest, User } from "@/types/api";

interface AuthContextValue {
  user: User | undefined;
  isLoading: boolean;
  login: ReturnType<typeof useLoginMutation>;
  register: ReturnType<typeof useRegisterMutation>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function writeSession(token: string, role: string) {
  setToken(token);
  document.cookie = `${SESSION_COOKIE}=${encodeURIComponent(token)}; Path=/; SameSite=Lax`;
  document.cookie = `${ROLE_COOKIE}=${encodeURIComponent(role)}; Path=/; SameSite=Lax`;
}

function clearSession() {
  clearToken();
  document.cookie = `${SESSION_COOKIE}=; Path=/; Max-Age=0`;
  document.cookie = `${ROLE_COOKIE}=; Path=/; Max-Age=0`;
}

function useLoginMutation() {
  const queryClient = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: (body: LoginRequest) =>
      api<AuthResponse>("/auth/login", {
        method: "POST",
        body: JSON.stringify(body),
      }),
    onSuccess: (data) => {
      writeSession(data.token, data.user.role);
      queryClient.setQueryData(["auth", "me"], data.user);
      router.push("/");
    },
  });
}

function useRegisterMutation() {
  const queryClient = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: (body: RegisterRequest) =>
      api<AuthResponse>("/auth/register", {
        method: "POST",
        body: JSON.stringify(body),
      }),
    onSuccess: (data) => {
      writeSession(data.token, data.user.role);
      queryClient.setQueryData(["auth", "me"], data.user);
      router.push("/");
    },
  });
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [hasToken] = useState(() => Boolean(getToken()));
  const me = useQuery({
    queryKey: ["auth", "me"],
    queryFn: () => api<User>("/auth/me"),
    enabled: hasToken,
  });
  const login = useLoginMutation();
  const register = useRegisterMutation();

  function logout() {
    clearSession();
    queryClient.clear();
    router.push("/login");
  }

  const user = me.data && isRole(me.data.role) ? me.data : undefined;

  return (
    <AuthContext.Provider
      value={{ user, isLoading: me.isLoading, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
