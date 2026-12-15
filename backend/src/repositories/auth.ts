import { prisma } from "../config/db";
import { User } from "../generated/prisma/client";
import { signupType } from "../validators/auth";

export const authRepo = {
  findByEmail: async (email: string): Promise<User | null> => {
    return await prisma.user.findUnique({
      where: {
        email,
      },
    });
  },

  create: async (user: Omit<signupType, "confirmPassword">): Promise<User> => {
    return await prisma.user.create({
      data: user,
    });
  },
};
