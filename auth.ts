import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

// Our mock users — Week 3 this comes from real database
const users = [
    {
        id: "1",
        name: "Kamal",
        email: "kamal@example.com",
        password: "kamal123",
        role: "Admin"
    },
    {
        id: "2",
        name: "Raj",
        email: "raj@example.com",
        password: "raj123",
        role: "User"
    },
];

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [
        Credentials({
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                const { email, password } = credentials as {
                    email: string;
                    password: string;
                };

                // Find user
                const user = users.find(
                    u => u.email === email && u.password === password
                );

                if (!user) return null; // null = auth failed

                // Return user object — NextAuth stores this in session
                return {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                };
            }
        })
    ],
    callbacks: {
        // Add role to JWT token
        async jwt({ token, user }) {
            if (user) {
                token.role = (user as any).role;
            }
            return token;
        },
        // Add role to session
        async session({ session, token }) {
            if (session.user) {
                (session.user as any).role = token.role;
            }
            return session;
        }
    },
    pages: {
        signIn: "/login", // Use our custom login page
    }
});