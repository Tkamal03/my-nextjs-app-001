import { NextResponse } from "next/server";

const users = [
    { id: 1, name: "Kamal", email: "kamal@example.com", role: "Admin" },
    { id: 2, name: "Raj", email: "raj@example.com", role: "User" },
    { id: 3, name: "Priya", email: "priya@example.com", role: "User" },
    { id: 4, name: "Anand", email: "anand@example.com", role: "Manager" },
];

// GET single user by ID
export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const user = users.find(u => u.id === parseInt(id));

    if (!user) {
        return NextResponse.json(
            { success: false, message: `User ${id} not found` },
            { status: 404 }
        );
    }

    return NextResponse.json({ success: true, data: user });
}

// DELETE user by ID
export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const userIndex = users.findIndex(u => u.id === parseInt(id));

    if (userIndex === -1) {
        return NextResponse.json(
            { success: false, message: `User ${id} not found` },
            { status: 404 }
        );
    }

    const deletedUser = users.splice(userIndex, 1);

    return NextResponse.json({
        success: true,
        message: "User deleted successfully",
        data: deletedUser[0]
    });
}