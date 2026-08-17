import type { AuthRepository } from "../domain/auth.repository";
import type { SessionTokenService } from "../domain/session-token-service";

export class LogoutAdminUseCase {
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly sessionTokenService: SessionTokenService,
  ) {}

  async execute(rawToken: string | undefined): Promise<void> {
    if (!rawToken) {
      return;
    }

    if (rawToken.length < 32 || rawToken.length > 128) {
      return;
    }

    const tokenHash = this.sessionTokenService.hash(rawToken);

    await this.authRepository.revokeSessionByTokenHash(tokenHash, new Date());
  }
}
