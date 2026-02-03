import { NextRequest, NextResponse } from "next/server";

const isProtectedPath = (pathname: string) =>
  pathname.startsWith("/admin") || pathname.startsWith("/user");

const isAdminPath = (pathname: string) => pathname.startsWith("/admin");

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (!isProtectedPath(pathname)) {
    return NextResponse.next();
  }

  const token = req.cookies.get("auth_token")?.value;
  if (!token) {
    const loginUrl = new URL("/login", req.url);
    return NextResponse.redirect(loginUrl);
  }

  if (isAdminPath(pathname)) {
    const rawUser = req.cookies.get("user_data")?.value ?? "";
    let role: string | null = null;

    try {
      role = rawUser ? JSON.parse(rawUser).role : null;
    } catch {
      role = null;
    }

    if (role !== "admin") {
      const fallbackUrl = new URL("/user/dashboard", req.url);
      return NextResponse.redirect(fallbackUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/user/:path*"],
};
