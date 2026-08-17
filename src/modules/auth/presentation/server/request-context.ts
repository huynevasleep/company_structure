import "server-only";

import { headers } from "next/headers";

import { createSecurityFingerprint } from "../../infrastructure/security-fingerprint";

export async function createLoginRequestContext(username: string) {
  const requestHeaders = await headers();

  const realIp = requestHeaders.get("x-real-ip")?.trim() || null;

  const forwardedIp =
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() || null;

  const ip = realIp ?? forwardedIp;

  const userAgent = requestHeaders.get("user-agent")?.slice(0, 500) ?? null;

  return {
    ipHash: ip ? createSecurityFingerprint(ip) : null,

    identifierHash: createSecurityFingerprint(username.trim().toLowerCase()),

    userAgent,
  };
}
