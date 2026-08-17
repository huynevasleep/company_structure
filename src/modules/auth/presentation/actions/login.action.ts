"use server";

import { redirect } from "next/navigation";

import { ADMIN_DASHBOARD_PATH } from "../../domain/auth.constants";

import { loginAdminUseCase } from "../../infrastructure/auth.container";

import { createLoginRequestContext } from "../server/request-context";

import { setAdminSessionCookie } from "../server/session-cookie";

import { loginSchema } from "../validation/login.schema";

import type { LoginActionState } from "./login-action-state";

export async function loginAdminAction(
  _previousState: LoginActionState,
  formData: FormData,
): Promise<LoginActionState> {
  const parsed = loginSchema.safeParse({
    username: formData.get("username"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    const errors = parsed.error.flatten().fieldErrors;

    return {
      status: "error",

      fieldErrors: {
        username: errors.username,
        password: errors.password,
      },
    };
  }

  const requestContext = await createLoginRequestContext(parsed.data.username);

  try {
    const result = await loginAdminUseCase.execute({
      username: parsed.data.username,
      password: parsed.data.password,

      ...requestContext,
    });

    if (!result.ok) {
      if (result.reason === "RATE_LIMITED") {
        return {
          status: "error",

          message:
            "Zbyt wiele prób logowania. Spróbuj ponownie za kilka minut.",
        };
      }

      if (result.reason === "ADMIN_UNAVAILABLE") {
        return {
          status: "error",

          message: "Logowanie jest chwilowo niedostępne.",
        };
      }

      return {
        status: "error",

        message: "Nieprawidłowy login lub hasło.",
      };
    }

    await setAdminSessionCookie(result.token, result.expiresAt);
  } catch (error) {
    console.error("[AUTH_LOGIN_ERROR]", error);

    return {
      status: "error",

      message: "Wystąpił błąd serwera. Spróbuj ponownie.",
    };
  }

  redirect(ADMIN_DASHBOARD_PATH);
}
