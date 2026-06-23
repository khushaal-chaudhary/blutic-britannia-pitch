import { NextRequest, NextResponse } from "next/server";

const COOKIE_NAME = "blutic_access";
const PASSWORD = process.env.SITE_PASSWORD || "britannia2026";

export function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;

  if (pathname.startsWith("/gate")) return NextResponse.next();

  const cookieToken = req.cookies.get(COOKIE_NAME)?.value;
  const queryToken = searchParams.get("k");

  if (cookieToken === PASSWORD || queryToken === PASSWORD) {
    const res = NextResponse.next();
    if (queryToken === PASSWORD && cookieToken !== PASSWORD) {
      res.cookies.set(COOKIE_NAME, PASSWORD, {
        httpOnly: true,
        secure: true,
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 30,
        path: "/",
      });
    }
    return res;
  }

  const url = req.nextUrl.clone();
  url.pathname = "/gate";
  url.searchParams.set("from", pathname);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|gate).*)"],
};
