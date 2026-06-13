import { auth } from "@/auth";
import { NextResponse } from "next/server";

export default auth((request) => {
    const { pathname } = request.nextUrl;
    const isLoggedIn = !!request.auth;

    const protectedRoutes = ['/dashboard', '/profile', '/settings', '/users',];
    const authRoutes = ['/login', '/register'];

    if (protectedRoutes.some(route => pathname.startsWith(route))) {
        if (!isLoggedIn) {
            const loginUrl = new URL('/login', request.url);
            loginUrl.searchParams.set('from', pathname);
            return NextResponse.redirect(loginUrl);
        }
    }

    if (authRoutes.some(route => pathname.startsWith(route))) {
        if (isLoggedIn) {
            return NextResponse.redirect(new URL('/dashboard', request.url));
        }
    }

    return NextResponse.next();
});

export const config = {
    matcher: [
        '/dashboard/:path*',
        '/users/:path*',
        '/profile/:path*',
        '/settings/:path*',
        '/login',
        '/register'
    ]
};