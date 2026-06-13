"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";

interface User {
    id: number;
    name: string;
    email: string;
    role: string;
}

export default function DashboardPage() {
    const router = useRouter();

    // NextAuth session — tells us who is logged in
    const { data: session, status } = useSession();

    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [newUser, setNewUser] = useState({ name: "", email: "", role: "User" });
    const [message, setMessage] = useState("");

    async function fetchUsers() {
        const response = await fetch("/api/users");
        const data = await response.json();
        setUsers(data.data);
        setLoading(false);
    }

    useEffect(() => {
        fetchUsers();
    }, []);

    async function handleAddUser() {
        if (!newUser.name || !newUser.email) {
            setMessage("❌ Please fill name and email!");
            return;
        }

        const response = await fetch("/api/users", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newUser)
        });

        const data = await response.json();

        if (data.success) {
            setMessage(`✅ User ${data.data.name} added successfully!`);
            setNewUser({ name: "", email: "", role: "User" });
            fetchUsers();
        }
    }

    async function handleDeleteUser(id: number) {
        const response = await fetch(`/api/users/${id}`, {
            method: "DELETE"
        });

        const data = await response.json();

        if (data.success) {
            setMessage(`✅ User deleted successfully!`);
            fetchUsers();
        }
    }

    async function handleLogout() {
        await signOut({ redirect: false });
        router.push("/login");
        // await fetch("/api/auth/logout", { method: "POST" });
        // router.push("/login");
        // router.refresh();
    }

    if (status === "loading" || loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-gray-50 p-8">
            {/* Header with session info */}
            <div className="flex justify-between items-center max-w-2xl mx-auto mb-8">
                <div>
                    <p className="text-gray-600">Welcome back,</p>
                    <p className="text-xl font-bold text-blue-700">
                        {session?.user?.name} 👋
                    </p>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                        {(session?.user as any)?.role}
                    </span>
                </div>
                <button
                    onClick={handleLogout}
                    className="bg-gray-700 text-white px-4 py-2 rounded-lg font-bold hover:bg-gray-800"
                >
                    Logout 🚪
                </button>
            </div>

            <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
                👥 User Dashboard
            </h1>

            {/* Add User Form */}
            <div className="bg-white p-6 rounded-xl shadow-md max-w-2xl mx-auto mb-8">
                <h2 className="text-xl font-bold text-gray-700 mb-4">➕ Add New User</h2>
                <div className="flex flex-col gap-3">
                    <input
                        type="text"
                        placeholder="Name"
                        value={newUser.name}
                        onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                        className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={newUser.email}
                        onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                        className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
                    />
                    <select
                        value={newUser.role}
                        onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                        className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
                    >
                        <option value="User">User</option>
                        <option value="Admin">Admin</option>
                        <option value="Manager">Manager</option>
                    </select>
                    <button
                        onClick={handleAddUser}
                        className="bg-blue-600 text-white py-2 rounded-lg font-bold hover:bg-blue-700"
                    >
                        Add User
                    </button>
                </div>
                {message && (
                    <p className="mt-3 text-sm font-semibold text-center">{message}</p>
                )}
            </div>

            {/* Users List */}
            <div className="max-w-2xl mx-auto">
                <h2 className="text-xl font-bold text-gray-700 mb-4">
                    📋 All Users ({users.length})
                </h2>
                <div className="flex flex-col gap-3">
                    {users.map((user) => (
                        <div
                            key={user.id}
                            className="bg-white p-4 rounded-xl shadow-sm flex justify-between items-center"
                        >
                            <div>
                                <p className="font-bold text-gray-800">{user.name}</p>
                                <p className="text-gray-500 text-sm">{user.email}</p>
                                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                                    {user.role}
                                </span>
                            </div>
                            <button
                                onClick={() => handleDeleteUser(user.id)}
                                className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-red-600"
                            >
                                Delete 🗑
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}