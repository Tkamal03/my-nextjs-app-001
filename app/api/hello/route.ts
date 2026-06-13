import { NextResponse } from "next/server";

// GET request handler
export async function GET() {
    return NextResponse.json({
        message: "Hello from Next.js API!",
        author: "Kamal",
        status: "success"
    });
}