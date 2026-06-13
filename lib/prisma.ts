import { PrismaClient } from "@prisma/client";
// 👆 Standard Prisma client import

declare global {
    var prisma: PrismaClient | undefined;
    // 👆 Global declaration to prevent multiple instances
}

const prisma = global.prisma || new PrismaClient();
// 👆 Simple! No extra options needed in Prisma 5
// DATABASE_URL is read automatically from .env.local

// if (process.env.NODE_ENV !== "production") {
//     global.prisma = prisma;
//     // 👆 Save to global only in development
//     // Prevents new instance on every hot reload
// }

export default prisma;
// 👆 Export single instance — import anywhere with:
// import prisma from "@/lib/prisma"