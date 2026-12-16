import { Request, Response, NextFunction } from "express";
import { ApiResponse } from "../utils/ApiResponse";
import { productService } from "../services/product";
import { ExpressError } from "../utils/ExpressError";
import { productQuerySchema } from "../validators/product";

export const productController = {
  allProducts: async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const query = productQuerySchema.parse(req.query);
      const products = await productService.allProducts(query);
      res
        .status(200)
        .json(new ApiResponse("Products Fetched Successfully.", products));
    } catch (err) {
      next(err);
    }
  },

  product: async (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    const { id } = req.params;
    const product = await productService.getProduct(id);
    res
      .status(200)
      .json(new ApiResponse("Product Fetched Successfully.", product));
    try {
    } catch (err) {
      next(err);
    }
  },

  addProduct: async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const files = (req.files as Express.Multer.File[]) || [];

      const product = await productService.addProduct(req.body, files);

      res
        .status(201)
        .json(new ApiResponse("Product Created Successfully.", product));
    } catch (err) {
      next(err);
    }
  },

  updateProduct: async (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { id } = req.params;

      if (!id) {
        throw new ExpressError(400, "Invalid product ID");
      }

      const files = (req.files as Express.Multer.File[]) || [];

      const product = await productService.updateProduct(id, req.body, files);

      res
        .status(200)
        .json(new ApiResponse("Product Updated Successfully.", product));
    } catch (err) {
      next(err);
    }
  },

  deleteProduct: async (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    const { id } = req.params;
    const product = await productService.deleteProduct(id);
    res
      .status(200)
      .json(new ApiResponse("Product Deleted Successfully.", product));
    try {
    } catch (err) {
      next(err);
    }
  },
};
