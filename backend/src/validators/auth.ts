import z from "zod";

export const login = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const signup = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Name must be at least 2 characters")
      .max(50, "Name cannot exceed 50 characters"),

    email: z.string().trim().email("Invalid email address").toLowerCase(),

    mobileNumber: z
      .string()
      .trim()
      .regex(/^[6-9]\d{9}$/, "Invalid mobile number")
      .optional(),

    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .max(100, "Password cannot exceed 100 characters"),

    confirmPassword: z.string().min(1, "Confirm password is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type loginType = z.infer<typeof login>;
export type signupType = z.infer<typeof signup>;
