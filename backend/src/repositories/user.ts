import { prisma } from "../config/db";
import { User } from "../generated/prisma/client";

export const userRepo = {
  getUser: async (id: string): Promise<Omit<User, "password"> | null> => {
    return await prisma.user.findUnique({
      where: { id },
      omit: {
        password: true,
      },
    });
  },

  getAllUsers: async (): Promise<any> => {
    const users = await prisma.user.findMany({
      where: {
        role: "USER",
      },
      select: {
        name: true,
        email: true,
        mobileNumber: true,
        _count: {
          select: {
            cartItems: true,
          },
        },
      },
    });

    return users.map(({ _count, ...user }) => ({
      ...user,
      cartItemsCount: _count.cartItems,
    }));
  },
};
