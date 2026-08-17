import "server-only";

import { z } from "zod";

const authEnvSchema = z.object({
  AUTH_HASH_SECRET: z.string().min(32, "AUTH_HASH_SECRET is too short."),

  ADMIN_SESSION_HOURS: z.coerce.number().int().min(1).max(168),
});

const result = authEnvSchema.safeParse({
  AUTH_HASH_SECRET: process.env.AUTH_HASH_SECRET,

  ADMIN_SESSION_HOURS: process.env.ADMIN_SESSION_HOURS ?? "8",
});

if (!result.success) {
  throw new Error("Invalid authentication environment configuration.");
}

export const authEnv = {
  hashSecret: result.data.AUTH_HASH_SECRET,
  sessionHours: result.data.ADMIN_SESSION_HOURS,
};
