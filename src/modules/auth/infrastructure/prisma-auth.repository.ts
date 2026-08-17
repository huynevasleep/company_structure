import "server-only";

import { prisma } from "@/infrastructure/database/prisma";

import type {
  AuthRepository,
  LoginFailureCounts,
  ValidSessionRecord,
} from "../domain/auth.repository";

import type {
  AdminCredentialRecord,
  LoginRequestContext,
} from "../domain/auth.types";

export class PrismaAuthRepository implements AuthRepository {
  async findAdmin(): Promise<AdminCredentialRecord | null> {
    return prisma.adminCredential.findUnique({
      where: {
        key: "PRIMARY",
      },

      select: {
        username: true,
        passwordHash: true,
        isActive: true,
      },
    });
  }

  async countRecentFailures(input: {
    since: Date;
    ipHash: string | null;
    identifierHash: string;
  }): Promise<LoginFailureCounts> {
    const impossibleIpValue = "__NO_REAL_IP_AVAILABLE__";

    const [global, identifier, ip] = await prisma.$transaction([
      prisma.loginAttempt.count({
        where: {
          successful: false,

          createdAt: {
            gte: input.since,
          },
        },
      }),

      prisma.loginAttempt.count({
        where: {
          successful: false,

          identifierHash: input.identifierHash,

          createdAt: {
            gte: input.since,
          },
        },
      }),

      prisma.loginAttempt.count({
        where: {
          successful: false,

          ipHash: input.ipHash ?? impossibleIpValue,

          createdAt: {
            gte: input.since,
          },
        },
      }),
    ]);

    return {
      global,
      identifier,
      ip: input.ipHash ? ip : 0,
    };
  }

  async recordFailedLogin(
    context: LoginRequestContext,
    now: Date,
  ): Promise<void> {
    await prisma.loginAttempt.create({
      data: {
        adminKey: "PRIMARY",

        ipHash: context.ipHash,

        identifierHash: context.identifierHash,

        userAgent: context.userAgent,

        successful: false,

        createdAt: now,
      },
    });
  }

  async completeSuccessfulLogin(
    input: LoginRequestContext & {
      tokenHash: string;
      expiresAt: Date;
      now: Date;
    },
  ): Promise<void> {
    await prisma.$transaction([
      prisma.loginAttempt.create({
        data: {
          adminKey: "PRIMARY",

          ipHash: input.ipHash,

          identifierHash: input.identifierHash,

          userAgent: input.userAgent,

          successful: true,

          createdAt: input.now,
        },
      }),

      prisma.adminSession.create({
        data: {
          adminKey: "PRIMARY",

          tokenHash: input.tokenHash,

          expiresAt: input.expiresAt,

          ipHash: input.ipHash,

          userAgent: input.userAgent,
        },
      }),

      prisma.adminCredential.update({
        where: {
          key: "PRIMARY",
        },

        data: {
          lastLoginAt: input.now,
        },
      }),
    ]);
  }

  async findValidSessionByTokenHash(
    tokenHash: string,
    now: Date,
  ): Promise<ValidSessionRecord | null> {
    return prisma.adminSession.findFirst({
      where: {
        tokenHash,

        revokedAt: null,

        expiresAt: {
          gt: now,
        },
      },

      select: {
        id: true,
        expiresAt: true,

        admin: {
          select: {
            username: true,
            isActive: true,
          },
        },
      },
    });
  }

  async revokeSessionByTokenHash(tokenHash: string, now: Date): Promise<void> {
    await prisma.adminSession.updateMany({
      where: {
        tokenHash,
        revokedAt: null,
      },

      data: {
        revokedAt: now,
      },
    });
  }
}
