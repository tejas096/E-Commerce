import { PrismaClient } from "../generated/prisma/client";

export const prisma = new PrismaClient();

export const connectDB = async () => {
  await prisma.$connect();
};
