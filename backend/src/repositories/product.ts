import { prisma } from "../config/db";
import { Prisma } from "../generated/prisma/client";

const publicProductSelect = {
  id: true,
  name: true,
  slug: true,
  shortDescription: true,
  price: true,
  compareAtPrice: true,
  stock: true,
  sizes: true,
  colors: true,
  images: true,
  averageRating: true,
  totalReviews: true,
  createdAt: true,
  imagePublicIds: true,
} satisfies Prisma.ProductSelect;

export const productRepo = {
  getAll: async (
    where: Prisma.ProductWhereInput,
    orderBy: Prisma.ProductOrderByWithRelationInput[],
    limit?: number,
  ) => {
    return prisma.product.findMany({
      where,
      orderBy,
      ...(limit !== undefined && { take: limit }),
      select: publicProductSelect,
    });
  },

  getById: async (id: string) => {
    return await prisma.product.findUnique({
      where: { id },
      select: publicProductSelect,
    });
  },

  getBySlug: async (slug: string) => {
    return await prisma.product.findUnique({
      where: { slug },
      select: publicProductSelect,
    });
  },

  create: async (data: Prisma.ProductCreateInput) => {
    return prisma.product.create({
      data,
      select: publicProductSelect,
    });
  },

  update: async (id: string, data: Prisma.ProductUpdateInput) => {
    return prisma.product.update({
      where: { id },
      data,
      select: publicProductSelect,
    });
  },

  delete: async (id: string) => {
    return await prisma.product.delete({
      where: { id },
      select: publicProductSelect,
    });
  },

  exists: async (productId: string): Promise<boolean> => {
    const product = await prisma.product.findUnique({
      where: { id: productId },
      select: { id: true },
    });

    return !!product;
  },
};
