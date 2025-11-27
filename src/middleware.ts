import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const url = request.nextUrl;

  // Routes protégées
  const protectedRoutes = ["/checkout", "/profile", "/admin"];

  const isProtected = protectedRoutes.some((route) =>
    url.pathname.startsWith(route)
  );

  // ➜ Le middleware NE PEUT PAS vérifier Cognito ici
  // Donc on laisse passer, et la page vérifiera côté client.

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/checkout/:path*",
    "/profile/:path*",
    "/admin/:path*",
  ],
};
