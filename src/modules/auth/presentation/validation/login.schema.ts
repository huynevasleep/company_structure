import { z } from "zod";

export const loginSchema = z.object({
  username: z
    .string()
    .trim()
    .min(1, "Wpisz login.")
    .max(100, "Login jest zbyt długi."),

  password: z
    .string()
    .min(1, "Wpisz hasło.")
    .max(128, "Hasło jest zbyt długie."),
});

export type LoginInput = z.infer<typeof loginSchema>;
