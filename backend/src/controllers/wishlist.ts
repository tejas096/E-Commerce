import { Request, Response, NextFunction } from "express";
import { wishlistService } from "../services/wishlist";
import { ExpressError } from "../utils/ExpressError";
import { ApiResponse } from "../utils/ApiResponse";

export const wishlistController = {
  getWishlist: async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        throw new ExpressError(401, "Unauthorized");
      }
      const wishlist = await wishlistService.getWishlist(userId);
      res
        .status(200)
        .json(new ApiResponse("Wishlist fetched successfully.", wishlist));
    } catch (err) {
      next(err);
    }
  },

  addItem: async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const userId = req.user?.id;
      const { productId } = req.body;
      if (!userId) {
        throw new ExpressError(401, "Unauthorized");
      }
      const data = await wishlistService.addItem(userId, productId);
      res
        .status(201)
        .json(new ApiResponse("Product added to wishlist successfully.", data));
    } catch (err) {
      next(err);
    }
  },

  removeItem: async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const userId = req.user?.id;
      const { productId } = req.params;
      if (!userId) {
        throw new ExpressError(401, "Unauthorized");
      }
      if (
        typeof productId !== "string" ||
        !/^[a-fA-F0-9]{24}$/.test(productId)
      ) {
        throw new ExpressError(400, "Invalid product ID");
      }
      const data = await wishlistService.removeItem(userId, productId);
      res
        .status(200)
        .json(
          new ApiResponse("Product removed from wishlist successfully.", data),
        );
    } catch (err) {
      next(err);
    }
  },

  clearWishlist: async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        throw new ExpressError(401, "Unauthorized");
      }
      const data = await wishlistService.clearWishlist(userId);
      res
        .status(200)
        .json(new ApiResponse("Wishlist cleared successfully.", data));
    } catch (err) {
      next(err);
    }
  },
};
