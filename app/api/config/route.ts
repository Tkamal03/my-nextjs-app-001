import { NextResponse } from "next/server";
// 👆 NextResponse — used to send JSON response back to client

export async function GET() {
    // 👆 GET function — handles GET requests to /api/config

    return NextResponse.json({
        // ✅ Safe to send — public variable
        appName: process.env.NEXT_PUBLIC_APP_NAME,
        // 👆 process.env — Node.js way to read environment variables

        // ✅ Safe to send — not sensitive
        environment: process.env.NODE_ENV,
        // 👆 NODE_ENV — automatically set by Next.js
        // "development" locally, "production" on Vercel

        // ❌ NEVER do this — exposing secrets!
        // secret: process.env.AUTH_SECRET  ← never send this!
    });
}