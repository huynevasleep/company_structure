export type AdminCredentialRecord = {
  username: string;
  passwordHash: string;
  isActive: boolean;
};

export type LoginRequestContext = {
  ipHash: string | null;
  identifierHash: string;
  userAgent: string | null;
};

export type AdminSessionIdentity = {
  sessionId: string;
  username: string;
  expiresAt: Date;
};

export type LoginAdminResult =
  | {
      ok: true;
      token: string;
      expiresAt: Date;
    }
  | {
      ok: false;
      reason: "INVALID_CREDENTIALS" | "RATE_LIMITED" | "ADMIN_UNAVAILABLE";
    };
