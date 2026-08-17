import { NextResponse, type NextRequest } from "next/server";

import {
  ADMIN_LOGIN_PATH,
  ADMIN_SESSION_COOKIE,
} from "@/modules/auth/domain/auth.constants";

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Trang login luôn được phép đi qua.
  if (pathname === ADMIN_LOGIN_PATH) {
    return NextResponse.next();
  }

  const isProtectedAdminRoute = pathname.startsWith(`${ADMIN_LOGIN_PATH}/`);

  if (!isProtectedAdminRoute) {
    return NextResponse.next();
  }

  // Chỉ optimistic check.
  // KHÔNG query Prisma ở Proxy.
  const hasSessionCookie = Boolean(
    request.cookies.get(ADMIN_SESSION_COOKIE)?.value,
  );

  if (hasSessionCookie) {
    return NextResponse.next();
  }

  const loginUrl = request.nextUrl.clone();

  loginUrl.pathname = ADMIN_LOGIN_PATH;

  loginUrl.search = "";

  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/adminphs/:path*"],
};
