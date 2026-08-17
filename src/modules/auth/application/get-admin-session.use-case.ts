import type { AuthRepository } from "../domain/auth.repository";
import type { AdminSessionIdentity } from "../domain/auth.types";
import type { SessionTokenService } from "../domain/session-token-service";

export class GetAdminSessionUseCase {
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly sessionTokenService: SessionTokenService,
  ) {}

  async execute(
    rawToken: string | undefined,
  ): Promise<AdminSessionIdentity | null> {
    if (!rawToken) {
      return null;
    }

    if (rawToken.length < 32 || rawToken.length > 128) {
      return null;
    }

    const tokenHash = this.sessionTokenService.hash(rawToken);

    const session = await this.authRepository.findValidSessionByTokenHash(
      tokenHash,
      new Date(),
    );

    if (!session) {
      return null;
    }

    if (!session.admin.isActive) {
      return null;
    }

    return {
      sessionId: session.id,
      username: session.admin.username,
      expiresAt: session.expiresAt,
    };
  }
}
