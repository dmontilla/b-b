import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

type Locale = 'es' | 'en' | 'por';            // usa 'pt' si corresponde
const SUPPORTED: readonly Locale[] = ['es','en','por'] as const;
const DEFAULT_LOCALE: Locale = 'es';

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // 0) BYPASS: Splash (p.ej. .webp, .css, .js)
   if (pathname === "/") {
    return NextResponse.next();
  }

  // 1) BYPASS: nunca tocar estáticos, API, ni nada con extensión (p.ej. .webp, .css, .js)
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname === '/favicon.ico' ||
    pathname === '/robots.txt' ||
    pathname === '/sitemap.xml' ||
    /\.[a-z0-9]+$/i.test(pathname) // <-- cualquier /algo.ext
  ) {
    return NextResponse.next();
  }

  // 2) Si ya viene con /{lang}, dejar pasar
  if (SUPPORTED.some(l => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) {
    return NextResponse.next();
  }

  // 3) Redirigir preservando el path (/about -> /es/about)
  const url = req.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}${pathname}`;
  return NextResponse.redirect(url);
}

// 4) Matcher: que no ejecute el middleware en _next, api ni archivos con extensión
export const config = {
  matcher: ['/((?!_next|api|favicon.ico|robots.txt|sitemap.xml|.*\\.[a-z0-9]+$).*)'],
};
