import { NextRequest, NextResponse } from "next/server";

// Map each subdomain to the internal folder it should serve.
const SUBDOMAIN_MAP: Record<string, string> = {
  links: "/links",
  mc: "/mc",
  shop: "/shop",
  songs: "/songs",
};

const ROOT_DOMAINS = ["juginsvault.com", "localhost"];

export function proxy(req: NextRequest) {
  const url = req.nextUrl;
  const hostname = req.headers.get("host") || ""; // e.g. "links.localhost:3000"
  const host = hostname.split(":")[0]; // e.g. "links.localhost" (port stripped)

  const subdomain = ROOT_DOMAINS.includes(host) ? null : host.split(".")[0];
  const rootDomain = subdomain ? host.split(".").slice(1).join(".") : host;

  // Only keep the port when we're on localhost - production doesn't need it
  const port =
    rootDomain === "localhost" && hostname.includes(":")
      ? `:${hostname.split(":")[1]}`
      : "";

  // Case 1: no subdomain, but path matches a known subdomain folder
  // -> redirect juginsvault.com/links to links.juginsvault.com
  if (!subdomain) {
    const matchedKey = Object.keys(SUBDOMAIN_MAP).find(
      (key) =>
        url.pathname === SUBDOMAIN_MAP[key] ||
        url.pathname.startsWith(SUBDOMAIN_MAP[key] + "/")
    );

    if (matchedKey) {
      const rest = url.pathname.slice(SUBDOMAIN_MAP[matchedKey].length);
      const redirectUrl = new URL(
        `${url.protocol}//${matchedKey}.${rootDomain}${port}${rest}${url.search}`
      );
      return NextResponse.redirect(redirectUrl);
    }

    return NextResponse.next();
  }

  // Case 2: known subdomain -> rewrite to its folder, preserving any sub-path
  // e.g. mc.juginsvault.com/shop -> /mc/shop
  const target = SUBDOMAIN_MAP[subdomain];

  if (target) {
    const newPath = `${target}${url.pathname === "/" ? "" : url.pathname}`;
    return NextResponse.rewrite(new URL(newPath, req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon\\.ico|icon|apple-icon|manifest|web-app-manifest|og-.*\\.png$|.*\\.webp$|sitemap\\.xml|robots\\.txt).*)"],
};