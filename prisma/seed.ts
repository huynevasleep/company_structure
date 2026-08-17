import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { hash } from "bcryptjs";
import { z } from "zod";

import { PrismaClient } from "../src/generated/prisma/client";

// ======================================================
// ENV VALIDATION
// ======================================================

const seedEnvSchema = z.object({
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required."),

  ADMIN_USERNAME: z
    .string()
    .trim()
    .min(1, "ADMIN_USERNAME is required.")
    .max(100, "ADMIN_USERNAME is too long."),

  ADMIN_PASSWORD: z
    .string()
    .min(12, "ADMIN_PASSWORD must contain at least 12 characters.")
    .max(128, "ADMIN_PASSWORD is too long."),
});

const envResult = seedEnvSchema.safeParse({
  DATABASE_URL: process.env.DATABASE_URL,
  ADMIN_USERNAME: process.env.ADMIN_USERNAME,
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD,
});

if (!envResult.success) {
  console.error(
    "Invalid seed environment variables:",
    z.prettifyError(envResult.error),
  );

  process.exit(1);
}

const env = envResult.data;

// ======================================================
// PRISMA
// ======================================================

const adapter = new PrismaPg({
  connectionString: env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

// ======================================================
// SEED ADMIN
// ======================================================

async function seedAdmin(): Promise<void> {
  const passwordHash = await hash(env.ADMIN_PASSWORD, 12);

  const admin = await prisma.adminCredential.upsert({
    where: {
      key: "PRIMARY",
    },

    create: {
      key: "PRIMARY",

      username: env.ADMIN_USERNAME,

      passwordHash,

      isActive: true,

      passwordChangedAt: new Date(),
    },

    // Quan trọng:
    // Không tự reset password khi chạy seed lại.
    update: {},
  });

  console.log(`Admin initialized: ${admin.username}`);
}

// ======================================================
// MAIN
// ======================================================

async function main(): Promise<void> {
  await seedAdmin();
}

main()
  .catch((error: unknown) => {
    console.error("Seed failed:", error);

    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
