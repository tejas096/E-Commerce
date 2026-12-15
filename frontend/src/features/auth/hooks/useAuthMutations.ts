import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { parseApiError } from "../../../lib/apiClient";
import { authService } from "../services/auth.service";
import { useAuthStore } from "../stores/auth.store";
import type { LoginRequestBody, SignupRequestBody } from "../types/auth.types";

/**
 * TanStack Query mutation hooks for verified backend auth endpoints.
 */
export function useLoginMutation() {
  const setUser = useAuthStore((state) => state.setUser);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: LoginRequestBody) => authService.login(payload),
    onSuccess: (response) => {
      if (response.data) {
        setUser(response.data);
      }
      queryClient.invalidateQueries({ queryKey: ["auth"] });
      toast.success(response.message || "Signed in successfully.");
    },
  });
}

export function useSignupMutation() {
  const setUser = useAuthStore((state) => state.setUser);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: SignupRequestBody) => authService.signup(payload),
    onSuccess: (response) => {
      if (response.data) {
        setUser(response.data);
      }
      queryClient.invalidateQueries({ queryKey: ["auth"] });
      toast.success(response.message || "Account created successfully.");
    },
  });
}

export function useLogoutMutation() {
  const clearSession = useAuthStore((state) => state.clearSession);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: (response) => {
      clearSession();
      queryClient.clear();
      toast.success(response.message || "Signed out successfully.");
    },
    onError: (error) => {
      const parsed = parseApiError(error);
      if (parsed.status === 401) {
        clearSession();
        queryClient.clear();
        toast.info("Your session was already cleared.");
        return;
      }
      toast.error(parsed.message);
    },
  });
}
