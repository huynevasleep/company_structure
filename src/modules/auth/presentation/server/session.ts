import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";

import { ADMIN_LOGIN_PATH } from "../../domain/auth.constants";

import { getAdminSessionUseCase } from "../../infrastructure/auth.container";

import { getAdminSessionCookie } from "./session-cookie";

export const getCurrentAdminSession = cache(async () => {
  const token = await getAdminSessionCookie();

  return getAdminSessionUseCase.execute(token);
});

export async function verifyAdminSession() {
  const session = await getCurrentAdminSession();

  if (!session) {
    redirect(ADMIN_LOGIN_PATH);
  }

  return session;
}
