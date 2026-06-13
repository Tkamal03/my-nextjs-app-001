"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleLogin() {
        setLoading(true);
        setError("");

        // NextAuth signIn — handles everything!
        const result = await signIn("credentials", {
            email,
            password,
            redirect: false // We handle redirect manually
        });

        if (result?.error) {
            setError("Invalid email or password");
            setLoading(false);
        } else {
            router.push("/dashboard");
            router.refresh();
        }
    }
    
    // async function handleLogin() {
    //     setLoading(true);
    //     setError("");

    //     const response = await fetch("/api/auth/login", {
    //         method: "POST",
    //         headers: { "Content-Type": "application/json" },
    //         body: JSON.stringify({ email, password })
    //     });

    //     const data = await response.json();

    //     if (data.success) {
    //         // Redirect to dashboard after login
    //         router.push("/dashboard");
    //         router.refresh();
    //     } else {
    //         setError(data.message);
    //         setLoading(false);
    //     }
    // }

    return (
        <main className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
                <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">
                    Welcome Back 👋
                </h1>
                <p className="text-gray-500 text-center mb-6">
                    Login to access your dashboard
                </p>

                <div className="flex flex-col gap-4">
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
                    />

                    {error && (
                        <p className="text-red-500 text-sm text-center">{error}</p>
                    )}

                    <button
                        onClick={handleLogin}
                        disabled={loading}
                        className="bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors disabled:opacity-50"
                    >
                        {loading ? "Logging in..." : "Login 🔐"}
                    </button>
                </div>

                <div className="mt-4 p-3 bg-gray-50 rounded-lg text-sm text-gray-600 text-center">
                    <p className="font-semibold mb-1">Test Credentials:</p>
                    <p>Email: kamal@example.com</p>
                    <p>Password: kamal123</p>
                </div>
            </div>
        </main>
    );
}