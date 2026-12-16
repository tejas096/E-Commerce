import { prisma } from "../config/db";

export const wishlistRepo = {
  getWishlist: async (userId: string) => {
    return prisma.user.findUnique({
      where: { id: userId },
      select: {
        wishlist: true,
      },
    });
  },

  addItem: async (userId: string, productId: string) => {
    return prisma.user.updateMany({
      where: {
        id: userId,
        NOT: {
          wishlist: {
            has: productId,
          },
        },
      },
      data: {
        wishlist: {
          push: productId,
        },
      },
    });
  },

  removeItem: async (userId: string, productId: string) => {
    const user = await prisma.user.findUniqueOrThrow({
      where: { id: userId },
      select: { wishlist: true },
    });

    return prisma.user.update({
      where: { id: userId },
      data: {
        wishlist: {
          set: user.wishlist.filter((id) => id !== productId),
        },
      },
      select: {
        wishlist: true,
      },
    });
  },

  clearWishlist: async (userId: string) => {
    return prisma.user.update({
      where: { id: userId },
      data: {
        wishlist: {
          set: [],
        },
      },
      select: {
        wishlist: true,
      },
    });
  },

  getWishlistProducts: async (wishlist: string[]) => {
    return prisma.product.findMany({
      where: {
        id: {
          in: wishlist,
        },
      },
      select: {
        id: true,
        name: true,
        slug: true,
        price: true,
        compareAtPrice: true,
        images: true,
        stock: true,
        sizes: true,
        colors: true,
        averageRating: true,
        totalReviews: true,
      },
    });
  },
};
