import { NextResponse } from "next/server";

const validUsers = [
    { email: "kamal@example.com", password: "kamal123", name: "Kamal", role: "Admin" },
    { email: "raj@example.com", password: "raj123", name: "Raj", role: "User" },
];

export async function POST(request: Request) {
    const { email, password } = await request.json();

    const user = validUsers.find(
        u => u.email === email && u.password === password
    );

    if (!user) {
        return NextResponse.json(
            { success: false, message: "Invalid email or password" },
            { status: 401 }
        );
    }

    // Create response with cookie
    const response = NextResponse.json({
        success: true,
        message: "Login successful",
        user: { name: user.name, email: user.email, role: user.role }
    });

    // Set auth cookie — this is what middleware checks!
    response.cookies.set('auth-token', `token-${user.email}`, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 // 24 hours
    });

    return response;
}