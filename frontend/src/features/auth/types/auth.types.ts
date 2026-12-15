export type UserRole = "USER" | "ADMIN";

/**
 * Matches Prisma `User` with `password` omitted by `backend/src/services/auth.ts`.
 */
export interface SafeUser {
  id: string;
  name: string;
  email: string;
  mobileNumber: string | null;
  role: UserRole;
  image: string | null;
  heroImage: string | null;
  isEmailVerified: boolean;
  isMobileVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

/**
 * Matches `backend/src/utils/ApiResponse.ts`.
 */
export interface ApiSuccessResponse<T = undefined> {
  success: boolean;
  message: string;
  data?: T;
}

export interface LoginRequestBody {
  email: string;
  password: string;
}

export interface SignupRequestBody {
  name: string;
  email: string;
  mobileNumber?: string;
  password: string;
  confirmPassword: string;
}
