import { prisma } from "../config/db";
import { Prisma, User } from "../generated/prisma/client";

export const authRepo = {
  findByEmail: async (email: string): Promise<User | null> => {
    return await prisma.user.findUnique({
      where: {
        email,
      },
    });
  },

  create: async (user: Prisma.UserCreateInput): Promise<User> => {
    return await prisma.user.create({
      data: user,
    });
  },
};
