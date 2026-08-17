import "server-only";

import { compare } from "bcryptjs";

import type { PasswordHasher } from "../domain/password-hasher";

export class BcryptPasswordHasher implements PasswordHasher {
  compare(plainText: string, passwordHash: string): Promise<boolean> {
    return compare(plainText, passwordHash);
  }
}
