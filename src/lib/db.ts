import { PrismaClient } from "@prisma/client";

// Singleton Prisma client — évite d'ouvrir trop de connexions en dev
// (et fonctionne avec Neon / PostgreSQL managé).
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
