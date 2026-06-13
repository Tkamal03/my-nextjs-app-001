import { NextResponse } from "next/server";

// Mock data — later this will come from real database
const users = [
    { id: 1, name: "Kamal", email: "kamal@example.com", role: "Admin" },
    { id: 2, name: "Raj", email: "raj@example.com", role: "User" },
    { id: 3, name: "Priya", email: "priya@example.com", role: "User" },
    { id: 4, name: "Anand", email: "anand@example.com", role: "Manager" },
];

// GET all users
export async function GET() {
    return NextResponse.json({
        success: true,
        count: users.length,
        data: users
    });
}

// POST — create new user
export async function POST(request: Request) {
    const body = await request.json();

    // Basic validation
    if (!body.name || !body.email) {
        return NextResponse.json(
            { success: false, message: "Name and email are required" },
            { status: 400 }
        );
    }

    const newUser = {
        id: users.length + 1,
        name: body.name,
        email: body.email,
        role: body.role || "User"
    };

    users.push(newUser);

    return NextResponse.json(
        { success: true, data: newUser },
        { status: 201 }
    );
}