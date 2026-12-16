import { z } from "zod";
import { Size } from "../generated/prisma/enums";

const parseJSON = (value: unknown) => {
  if (typeof value === "string") {
    try {
      return JSON.parse(value);
    } catch {
      return value;
    }
  }

  return value;
};

const integer = (min: number) =>
  z.preprocess(
    (value) =>
      typeof value === "string" && value.trim() !== "" ? Number(value) : value,
    z.number().int().min(min).max(2147483647),
  );

const productSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(3, "Product name must contain at least 3 characters")
      .max(100),

    slug: z
      .string()
      .trim()
      .min(3)
      .max(150)
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Invalid product slug"),

    description: z
      .string()
      .trim()
      .min(10, "Description must contain at least 10 characters")
      .max(10000),

    shortDescription: z.string().trim().max(300).optional(),

    specifications: z
      .preprocess(parseJSON, z.record(z.string(), z.json()))
      .optional(),

    price: integer(1),

    compareAtPrice: integer(1).nullable().optional(),

    costPrice: integer(0),

    stock: integer(0),

    sizes: z.preprocess(
      parseJSON,
      z.array(z.nativeEnum(Size)).min(1, "Select at least one size"),
    ),

    colors: z.preprocess(
      parseJSON,
      z.array(z.string().trim().min(1)).min(1, "Select at least one color"),
    ),
  })
  .strict();

export const addProductSchema = productSchema
  .extend({
    stock: integer(0).default(0),
  })
  .superRefine((data, ctx) => {
    if (data.compareAtPrice != null && data.compareAtPrice < data.price) {
      ctx.addIssue({
        code: "custom",
        path: ["compareAtPrice"],
        message: "Compare at price cannot be less than selling price",
      });
    }
  });

export const editProductSchema = productSchema
  .partial()
  .superRefine((data, ctx) => {
    if (
      data.compareAtPrice != null &&
      data.price !== undefined &&
      data.compareAtPrice < data.price
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["compareAtPrice"],
        message: "Compare at price cannot be less than selling price",
      });
    }
  });

export const productQuerySchema = z.object({
  type: z.enum(["all", "new-arrivals", "top-sales", "trending"]).default("all"),
  limit: z.coerce.number().int().min(1).max(50).default(10).optional(),
});

export type ProductQueryInput = z.infer<typeof productQuerySchema>;

export type EditProductInput = z.infer<typeof editProductSchema>;

export type AddProductInput = z.infer<typeof addProductSchema>;
