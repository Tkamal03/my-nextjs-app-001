import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { SessionProvider } from "next-auth/react";

export const metadata: Metadata = {
  title: "Kamal's Next.js App",
  description: "My first Next.js app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SessionProvider>
          {/* Navigation Bar */}
          <nav className="bg-violet-400 text-white px-8 py-4 flex gap-8">
            <Link href="/" className="font-bold hover:underline">
              Home
            </Link>
            <Link href="/about" className="font-bold hover:underline">
              About
            </Link>
            <Link href="/contact" className="font-bold hover:underline">
              Contact
            </Link>
          </nav>

          {/* Page Content */}
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
