import { z } from "zod";

/**
 * Aligned strictly with `backend/src/validators/auth.ts` (`login`).
 */
export const loginFormSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters."),
  keepSignedIn: z.boolean().optional(),
});

/**
 * Aligned strictly with `backend/src/validators/auth.ts` (`signup`),
 * plus the UI terms checkbox from the Stitch Sign Up design.
 */
export const signupFormSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Name must be at least 2 characters.")
      .max(50, "Name cannot exceed 50 characters."),
    email: z
      .string()
      .trim()
      .email("Please enter a valid email address.")
      .toLowerCase(),
    mobileNumber: z
      .string()
      .trim()
      .refine(
        (val) => val === "" || /^[6-9]\d{9}$/.test(val),
        "Enter a valid 10-digit mobile number starting with 6–9.",
      ),
    password: z
      .string()
      .min(6, "Password must be at least 6 characters.")
      .max(100, "Password cannot exceed 100 characters."),
    confirmPassword: z
      .string()
      .min(1, "Please confirm your password."),
    acceptTerms: z
      .boolean()
      .refine((val) => val === true, {
        message: "Please accept the Terms of Service to continue.",
      }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const forgotPasswordFormSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
});

export const resetPasswordFormSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .max(100, "Password cannot exceed 100 characters."),
    confirmPassword: z
      .string()
      .min(1, "Please confirm your new password."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export type LoginFormValues = z.infer<typeof loginFormSchema>;
export type SignupFormValues = z.infer<typeof signupFormSchema>;
export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordFormSchema>;
export type ResetPasswordFormValues = z.infer<typeof resetPasswordFormSchema>;
