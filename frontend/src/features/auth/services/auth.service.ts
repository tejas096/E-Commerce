import { API_BASE_URL, apiClient } from "../../../lib/apiClient";
import type {
  ApiSuccessResponse,
  LoginRequestBody,
  SafeUser,
  SignupRequestBody,
} from "../types/auth.types";

/**
 * Auth API service mapped strictly to `backend/src/routes/auth.ts`.
 */
export const authService = {
  login: async (
    payload: LoginRequestBody,
  ): Promise<ApiSuccessResponse<SafeUser>> => {
    const response = await apiClient.post<ApiSuccessResponse<SafeUser>>(
      "/auth/login",
      payload,
    );
    return response.data;
  },

  signup: async (
    payload: SignupRequestBody,
  ): Promise<ApiSuccessResponse<SafeUser>> => {
    const response = await apiClient.post<ApiSuccessResponse<SafeUser>>(
      "/auth/signup",
      payload,
    );
    return response.data;
  },

  logout: async (): Promise<ApiSuccessResponse> => {
    const response = await apiClient.delete<ApiSuccessResponse>("/auth/logout");
    return response.data;
  },

  getGoogleOAuthUrl: (): string => `${API_BASE_URL}/auth/google`,
};
