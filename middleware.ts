import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { locales, defaultLocale } from "./lib/i18n"

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // Check if there is any supported locale in the pathname
  const pathnameIsMissingLocale = locales.every(
    (locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`,
  )

  // Redirect if there is no locale
  if (pathnameIsMissingLocale) {
    const locale = getLocale(request)
    return NextResponse.redirect(new URL(`/${locale}${pathname.startsWith("/") ? "" : "/"}${pathname}`, request.url))
  }

  // Continue to next middleware/handler if locale is present
  return NextResponse.next()
}

function getLocale(request: NextRequest): string {
  // Check if user has a preferred locale in cookie
  const localeCookie = request.cookies.get("NEXT_LOCALE")?.value
  if (localeCookie && locales.includes(localeCookie as any)) {
    return localeCookie
  }

  // Check Accept-Language header
  const acceptLanguage = request.headers.get("Accept-Language")
  if (acceptLanguage) {
    const preferredLocale = acceptLanguage.split(",")[0].split("-")[0].toLowerCase()

    if (preferredLocale === "fa" || preferredLocale === "per") {
      return "fa"
    }
    if (preferredLocale === "en") {
      return "en"
    }
  }

  // Default to Persian
  return defaultLocale
}

export const config = {
  // Matcher ignoring `/_next/`, `/api/`, static files
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
}

