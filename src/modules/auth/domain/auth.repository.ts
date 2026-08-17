import type { AdminCredentialRecord, LoginRequestContext } from "./auth.types";

export type LoginFailureCounts = {
  global: number;
  ip: number;
  identifier: number;
};

export type ValidSessionRecord = {
  id: string;
  expiresAt: Date;

  admin: {
    username: string;
    isActive: boolean;
  };
};

export interface AuthRepository {
  findAdmin(): Promise<AdminCredentialRecord | null>;

  countRecentFailures(input: {
    since: Date;
    ipHash: string | null;
    identifierHash: string;
  }): Promise<LoginFailureCounts>;

  recordFailedLogin(context: LoginRequestContext, now: Date): Promise<void>;

  completeSuccessfulLogin(
    input: LoginRequestContext & {
      tokenHash: string;
      expiresAt: Date;
      now: Date;
    },
  ): Promise<void>;

  findValidSessionByTokenHash(
    tokenHash: string,
    now: Date,
  ): Promise<ValidSessionRecord | null>;

  revokeSessionByTokenHash(tokenHash: string, now: Date): Promise<void>;
}
