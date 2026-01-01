import { PrismaClient } from "@/generated/prisma/client";

const globalForPrisma = global as unknown as {
  prisma: PrismaClient;
};

const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export default prisma;

// This code sets up a singleton pattern for the Prisma database client to prevent creating multiple database connections during development:

// Line by line:

// Import: Gets the PrismaClient from your generated Prisma types

// Type assertion: Extends the global object's type to include a prisma property (TypeScript doesn't know about custom properties on global by default)

// Singleton instance: Creates a new PrismaClient only if one doesn't already exist on the global object. This is the key line - it reuses the existing client if available

// Development check: In non-production environments (development), stores the Prisma instance on the global object. This persists across hot reloads in Next.js

// Export: Makes the prisma client available throughout your app

// Why this pattern?

// In Next.js development mode, hot module reloading can cause your code to re-execute multiple times. Without this pattern, you'd create a new database connection on each reload, eventually exhausting your database's connection limit. By storing the client on global, it survives reloads.

// In production, hot reloading doesn't happen, so each instance gets a fresh client (which is fine since the code only runs once during deployment).