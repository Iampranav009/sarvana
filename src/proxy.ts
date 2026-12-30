import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const COMMUNITY_HOST = "community.sarvanaa.in";
const COMMUNITY_ORIGIN = `https://${COMMUNITY_HOST}`;
const MAIN_HOSTS = new Set(["sarvanaa.in", "www.sarvanaa.in"]);
const MAIN_ORIGIN = "https://www.sarvanaa.in";

/**
 * The community page lives in this repo as the internal /community route,
 * but its only public address is https://community.sarvanaa.in.
 *
 * - community.sarvanaa.in/            -> rewrites to /community
 * - community.sarvanaa.in/community   -> redirects to the subdomain root
 * - community.sarvanaa.in/<main path> -> redirects to the main site
 * - sarvanaa.in/community             -> redirects to the subdomain
 *
 * Local and preview hosts are left alone so /community stays directly
 * viewable while developing and verifying deployments.
 */
export function proxy(request: NextRequest) {
  // nextUrl.hostname is normalised to localhost in dev, so read the
  // actual Host header (Vercel sets x-forwarded-host to the public host).
  const host = (
    request.headers.get("x-forwarded-host") ??
    request.headers.get("host") ??
    request.nextUrl.hostname
  )
    .split(":")[0]
    .toLowerCase();
  const { pathname, search } = request.nextUrl;
  const isCommunityPath =
    pathname === "/community" || pathname.startsWith("/community/");

  if (host === COMMUNITY_HOST) {
    if (pathname === "/") {
      const url = request.nextUrl.clone();
      url.pathname = "/community";
      return NextResponse.rewrite(url);
    }
    if (isCommunityPath) {
      return NextResponse.redirect(`${COMMUNITY_ORIGIN}/${search}`, 308);
    }
    return NextResponse.redirect(`${MAIN_ORIGIN}${pathname}${search}`, 308);
  }

  if (MAIN_HOSTS.has(host) && isCommunityPath) {
    return NextResponse.redirect(`${COMMUNITY_ORIGIN}/${search}`, 308);
  }

  return NextResponse.next();
}

export const config = {
  // Run on page paths only: skip Next internals and any path with a file
  // extension (public assets, favicon, sitemap.xml, robots.txt, artwork).
  matcher: [
    "/",
    "/community",
    "/((?!_next/|api/|.*\\.[a-zA-Z0-9]+$).+)",
  ],
};
