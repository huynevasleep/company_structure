import {
  LOGIN_RATE_WINDOW_MS,
  MAX_FAILED_LOGIN_GLOBAL,
  MAX_FAILED_LOGIN_PER_IP,
  MAX_FAILED_LOGIN_WITHOUT_IP,
} from "../domain/auth.constants";

import type { AuthRepository } from "../domain/auth.repository";
import type {
  LoginAdminResult,
  LoginRequestContext,
} from "../domain/auth.types";
import type { PasswordHasher } from "../domain/password-hasher";
import type { SessionTokenService } from "../domain/session-token-service";

type LoginAdminInput = LoginRequestContext & {
  username: string;
  password: string;
};

export class LoginAdminUseCase {
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly passwordHasher: PasswordHasher,
    private readonly sessionTokenService: SessionTokenService,
    private readonly sessionHours: number,
  ) {}

  async execute(input: LoginAdminInput): Promise<LoginAdminResult> {
    const now = new Date();

    const since = new Date(now.getTime() - LOGIN_RATE_WINDOW_MS);

    const attempts = await this.authRepository.countRecentFailures({
      since,
      ipHash: input.ipHash,
      identifierHash: input.identifierHash,
    });

    const ipRateLimited =
      input.ipHash !== null && attempts.ip >= MAX_FAILED_LOGIN_PER_IP;

    const fallbackRateLimited =
      input.ipHash === null &&
      attempts.identifier >= MAX_FAILED_LOGIN_WITHOUT_IP;

    const globalRateLimited = attempts.global >= MAX_FAILED_LOGIN_GLOBAL;

    if (ipRateLimited || fallbackRateLimited || globalRateLimited) {
      return {
        ok: false,
        reason: "RATE_LIMITED",
      };
    }

    const admin = await this.authRepository.findAdmin();

    if (!admin) {
      return {
        ok: false,
        reason: "ADMIN_UNAVAILABLE",
      };
    }

    // Luôn chạy password compare,
    // kể cả username sai.
    const passwordMatches = await this.passwordHasher.compare(
      input.password,
      admin.passwordHash,
    );

    const usernameMatches = input.username === admin.username;

    const credentialsValid =
      admin.isActive && usernameMatches && passwordMatches;

    if (!credentialsValid) {
      await this.authRepository.recordFailedLogin(
        {
          ipHash: input.ipHash,
          identifierHash: input.identifierHash,
          userAgent: input.userAgent,
        },
        now,
      );

      return {
        ok: false,
        reason: "INVALID_CREDENTIALS",
      };
    }

    const token = this.sessionTokenService.generate();

    const tokenHash = this.sessionTokenService.hash(token);

    const expiresAt = new Date(
      now.getTime() + this.sessionHours * 60 * 60 * 1000,
    );

    await this.authRepository.completeSuccessfulLogin({
      tokenHash,
      expiresAt,
      now,

      ipHash: input.ipHash,
      identifierHash: input.identifierHash,
      userAgent: input.userAgent,
    });

    return {
      ok: true,
      token,
      expiresAt,
    };
  }
}
