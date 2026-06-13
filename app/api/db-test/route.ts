import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
// 👆 Import our single Prisma instance
// @/ means root of project (configured in tsconfig.json)

export async function GET() {
    // 👆 Handle GET request to /api/db-test

    try {
        // 👆 try/catch — always wrap database calls
        // Database can fail — network issues, wrong credentials etc.

        // Create a test user in database
        const testUser = await prisma.user.create({
            // 👆 prisma.user — refers to User model in schema.prisma
            // .create() — INSERT INTO users ... in SQL
            data: {
                name: "Test Kamal",
                email: `test-${Date.now()}@example.com`,
                // 👆 Date.now() — adds timestamp to make email unique
                password: "hashed-password-here",
                role: "Admin"
            }
        });

        // Count all users in database
        const userCount = await prisma.user.count();
        // 👆 .count() — SELECT COUNT(*) FROM users in SQL

        return NextResponse.json({
            success: true,
            message: "Database connected successfully! 🎉",
            testUser,
            totalUsers: userCount
        });

    } catch (error) {
        // 👆 catch — runs if database operation fails
        return NextResponse.json(
            {
                success: false,
                message: "Database connection failed",
                error: String(error)
                // 👆 String(error) — converts error object to readable text
            },
            { status: 500 }
            // 👆 500 — Internal Server Error status code
        );
    }
}