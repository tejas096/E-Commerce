import { prisma } from "../config/db";
import { productRepo } from "../repositories/product";
import { wishlistRepo } from "../repositories/wishlist";
import { ExpressError } from "../utils/ExpressError";

export const wishlistService = {
  getWishlist: async (userId: string) => {
    const user = await wishlistRepo.getWishlist(userId);
    if (!user) {
      throw new ExpressError(404, "User not found");
    }
    if (user.wishlist.length === 0) {
      return [];
    }
    return wishlistRepo.getWishlistProducts(user.wishlist);
  },

  addItem: async (userId: string, productId: string) => {
    const user = await wishlistRepo.getWishlist(userId);
    if (!user) {
      throw new ExpressError(404, "User not found");
    }
    const productExists = await productRepo.exists(productId);
    if (!productExists) {
      throw new ExpressError(404, "Product not found");
    }
    if (user.wishlist.includes(productId)) {
      throw new ExpressError(409, "Product already exists in wishlist");
    }
    const result = await wishlistRepo.addItem(userId, productId);
    if (result.count === 0) {
      throw new ExpressError(409, "Unable to add product to wishlist");
    }
    return result;
  },

  removeItem: async (userId: string, productId: string) => {
    const user = await wishlistRepo.getWishlist(userId);
    if (!user) {
      throw new ExpressError(404, "User not found");
    }
    if (!user.wishlist.includes(productId)) {
      throw new ExpressError(404, "Product not found in wishlist");
    }
    const result = await wishlistRepo.removeItem(userId, productId);
    return result.wishlist;
  },

  clearWishlist: async (userId: string) => {
    const user = await wishlistRepo.getWishlist(userId);
    if (!user) {
      throw new ExpressError(404, "User not found");
    }
    const result = await wishlistRepo.clearWishlist(userId);
    return result.wishlist;
  },
};
