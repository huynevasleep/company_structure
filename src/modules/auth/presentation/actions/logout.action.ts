"use server";

import { redirect } from "next/navigation";

import { ADMIN_LOGIN_PATH } from "../../domain/auth.constants";

import { logoutAdminUseCase } from "../../infrastructure/auth.container";

import {
  clearAdminSessionCookie,
  getAdminSessionCookie,
} from "../server/session-cookie";

export async function logoutAdminAction(): Promise<void> {
  const token = await getAdminSessionCookie();

  try {
    await logoutAdminUseCase.execute(token);
  } catch (error) {
    console.error("[AUTH_LOGOUT_ERROR]", error);
  } finally {
    await clearAdminSessionCookie();
  }

  redirect(ADMIN_LOGIN_PATH);
}
