import { PrismaClient } from "./src/generated/prisma/client"
import { withAccelerate } from "@prisma/extension-accelerate"
 
const globalForPrisma = globalThis as unknown as { prisma: PrismaClient }

const accelerateUrl =
  process.env.PRISMA_ACCELERATE_URL ?? process.env.DATABASE_URL
 
export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    accelerateUrl: accelerateUrl!,
  }).$extends(withAccelerate())
 
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma