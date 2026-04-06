import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/* --------------------------------------------------------------------------
   Security Headers
   -------------------------------------------------------------------------- */
const securityHeaders: Record<string, string> = {
  "X-DNS-Prefetch-Control": "on",
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
  "X-Frame-Options": "SAMEORIGIN",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy":
    "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  "X-XSS-Protection": "1; mode=block",
};

/* --------------------------------------------------------------------------
   Protected Route Prefixes
   -------------------------------------------------------------------------- */
const protectedPrefixes = ["/client-portal", "/admin"];

/* --------------------------------------------------------------------------
   Proxy Function
   -------------------------------------------------------------------------- */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if the route is protected
  const isProtected = protectedPrefixes.some((prefix) =>
    pathname.startsWith(prefix)
  );

  if (isProtected) {
    // Check for auth session token (next-auth v5 uses this cookie name)
    const sessionToken =
      request.cookies.get("authjs.session-token")?.value ||
      request.cookies.get("__Secure-authjs.session-token")?.value;

    if (!sessionToken) {
      const signInUrl = new URL("/auth/signin", request.url);
      signInUrl.searchParams.set("callbackUrl", pathname);
      const redirectResponse = NextResponse.redirect(signInUrl);

      // Apply security headers to redirect response
      for (const [key, value] of Object.entries(securityHeaders)) {
        redirectResponse.headers.set(key, value);
      }

      return redirectResponse;
    }
  }

  // Continue with the request and apply security headers
  const response = NextResponse.next();

  for (const [key, value] of Object.entries(securityHeaders)) {
    response.headers.set(key, value);
  }

  return response;
}

/* --------------------------------------------------------------------------
   Matcher Configuration
   -------------------------------------------------------------------------- */
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     * - public folder assets (images, fonts, etc.)
     */
    "/((?!_next/static|_next/image|favicon\\.ico|sitemap\\.xml|robots\\.txt|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff|woff2|ttf|eot)$).*)",
  ],
};
