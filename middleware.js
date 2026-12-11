import { NextResponse } from "next/server";

export function middleware(request) {
  const host = request.headers.get("host") || "";
  const hostname = host.split(":")[0].toLowerCase();
  if (hostname === "credflow.ai") {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.hostname = "www.credflow.ai";
    url.port = "";
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};
