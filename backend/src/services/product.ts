import { productRepo } from "../repositories/product";
import { ExpressError } from "../utils/ExpressError";
import {
  AddProductInput,
  EditProductInput,
  ProductQueryInput,
} from "../validators/product";
import {
  uploadMultipleImages,
  deleteMultipleImages,
} from "../utils/uploadToCloudinary";
import { Prisma } from "../generated/prisma/client";

export const productService = {
  allProducts: async (query: ProductQueryInput) => {
    const { type, limit } = query;
    const where: Prisma.ProductWhereInput = {};
    let orderBy: Prisma.ProductOrderByWithRelationInput[] = [];

    switch (type) {
      case "new-arrivals":
        where.stock = { gt: 0 };
        orderBy = [{ createdAt: "desc" }];
        break;

      case "top-sales":
        where.stock = { gt: 0 };
        where.totalSold = { gt: 0 };
        orderBy = [{ totalSold: "desc" }, { averageRating: "desc" }];
        break;

      case "trending":
        where.stock = { gt: 0 };
        where.lastSoldAt = {
          gte: new Date(Date.now() - 100 * 24 * 60 * 60 * 1000),
        };
        orderBy = [
          { totalViews: "desc" },
          { totalSold: "desc" },
          { lastSoldAt: "desc" },
        ];
        break;

      default:
        orderBy = [{ createdAt: "desc" }];
    }
    orderBy.push({ id: "asc" });
    return productRepo.getAll(where, orderBy, limit);
  },

  getProduct: async (id: string) => {
    if (!id) throw new ExpressError(404, "Product ID Invalid");
    const product = await productRepo.getById(id);
    if (product) throw new ExpressError(404, "Product Not Found");
    return product;
  },

  addProduct: async (data: AddProductInput, files: Express.Multer.File[]) => {
    if (!files.length) {
      throw new ExpressError(400, "At least one product image is required");
    }
    if (files.length > 5) {
      throw new ExpressError(400, "Maximum 5 product images are allowed");
    }
    const existingProduct = await productRepo.getBySlug(data.slug);
    if (existingProduct) {
      throw new ExpressError(409, "Product with this slug already exists");
    }
    const uploadedImages = await uploadMultipleImages(files);
    try {
      const product = await productRepo.create({
        ...data,
        images: uploadedImages.map((image) => image.url),
        imagePublicIds: uploadedImages.map((image) => image.publicId),
      });

      return product;
    } catch (err) {
      await deleteMultipleImages(uploadedImages.map((image) => image.publicId));
      throw err;
    }
  },

  updateProduct: async (
    id: string,
    data: EditProductInput,
    files: Express.Multer.File[],
  ) => {
    const existingProduct = await productRepo.getById(id);
    if (!existingProduct) {
      throw new ExpressError(404, "Product not found");
    }
    if (!Object.keys(data).length && !files.length) {
      throw new ExpressError(400, "No product changes provided");
    }
    if (data.slug && data.slug !== existingProduct.slug) {
      const slugExists = await productRepo.getBySlug(data.slug);

      if (slugExists) {
        throw new ExpressError(409, "Product slug already exists");
      }
    }
    const finalPrice = data.price ?? existingProduct.price;
    const finalCompareAtPrice =
      data.compareAtPrice !== undefined
        ? data.compareAtPrice
        : existingProduct.compareAtPrice;

    if (finalCompareAtPrice != null && finalCompareAtPrice < finalPrice) {
      throw new ExpressError(
        400,
        "Compare at price cannot be less than selling price",
      );
    }
    if (files.length > 5) {
      throw new ExpressError(400, "Maximum 5 product images are allowed");
    }
    if (!files.length) {
      return await productRepo.update(id, data);
    }
    const uploadedImages = await uploadMultipleImages(files);
    let updatedProduct;
    try {
      updatedProduct = await productRepo.update(id, {
        ...data,

        images: uploadedImages.map((image) => image.url),

        imagePublicIds: uploadedImages.map((image) => image.publicId),
      });
    } catch (err) {
      await deleteMultipleImages(uploadedImages.map((image) => image.publicId));
      throw err;
    }
    await deleteMultipleImages(existingProduct.imagePublicIds);
    return updatedProduct;
  },

  deleteProduct: async (id: string) => {
    if (!id) throw new ExpressError(404, "Product ID Invalid");
    const product = await productRepo.delete(id);
    if (product) throw new ExpressError(404, "Product Not Found");
    return product;
  },
};
