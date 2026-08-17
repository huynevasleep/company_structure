import "server-only";

import { createHash, randomBytes } from "node:crypto";

import type { SessionTokenService } from "../domain/session-token-service";

export class NodeSessionTokenService implements SessionTokenService {
  generate(): string {
    return randomBytes(32).toString("base64url");
  }

  hash(token: string): string {
    return createHash("sha256").update(token).digest("hex");
  }
}
