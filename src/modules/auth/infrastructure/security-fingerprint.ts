import "server-only";

import { createHmac } from "node:crypto";

import { authEnv } from "./auth-env";

export function createSecurityFingerprint(value: string): string {
  return createHmac("sha256", authEnv.hashSecret).update(value).digest("hex");
}
