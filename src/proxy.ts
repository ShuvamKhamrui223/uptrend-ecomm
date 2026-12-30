import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

const LEGACY_REDIRECTS: Record<string, string> = {
  '/Homepage.html': '/',
  '/Catalog.html': '/catalog',
  '/ProductDetail.html': '/products/court-low-sneaker',
  '/ReservationCart.html': '/cart',
};

/**
 * Next.js 16 Proxy convention (replaces deprecated middleware.ts).
 * Handles legacy Stitch HTML route redirects and attaches baseline security headers.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  for (const [legacyPath, destination] of Object.entries(LEGACY_REDIRECTS)) {
    if (pathname.toLowerCase().endsWith(legacyPath.toLowerCase())) {
      const url = request.nextUrl.clone();
      url.pathname = destination;
      return NextResponse.redirect(url, 308);
    }
  }

  const response = NextResponse.next();
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|images/).*)',
  ],
};
