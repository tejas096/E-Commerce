import { create } from "zustand";
import type { SafeUser } from "../types/auth.types";

interface AuthState {
  user: SafeUser | null;
  oauthAuthenticated: boolean;
  setUser: (user: SafeUser) => void;
  setOAuthAuthenticated: (authenticated: boolean) => void;
  clearSession: () => void;
}

/**
 * Client-side auth UI state.
 * Note: The backend currently has no current-user lookup endpoint (`GET /api/auth/me`),
 * so `user` reflects the most recent verified login/signup response in this session.
 */
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  oauthAuthenticated: false,
  setUser: (user) => set({ user, oauthAuthenticated: false }),
  setOAuthAuthenticated: (oauthAuthenticated) => set({ oauthAuthenticated }),
  clearSession: () => set({ user: null, oauthAuthenticated: false }),
}));
