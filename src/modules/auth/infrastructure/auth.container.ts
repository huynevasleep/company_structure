import "server-only";

import { GetAdminSessionUseCase } from "../application/get-admin-session.use-case";
import { LoginAdminUseCase } from "../application/login-admin.use-case";
import { LogoutAdminUseCase } from "../application/logout-admin.use-case";

import { authEnv } from "./auth-env";
import { BcryptPasswordHasher } from "./bcrypt-password-hasher";
import { NodeSessionTokenService } from "./node-session-token.service";
import { PrismaAuthRepository } from "./prisma-auth.repository";

const authRepository = new PrismaAuthRepository();

const passwordHasher = new BcryptPasswordHasher();

const sessionTokenService = new NodeSessionTokenService();

export const loginAdminUseCase = new LoginAdminUseCase(
  authRepository,
  passwordHasher,
  sessionTokenService,
  authEnv.sessionHours,
);

export const getAdminSessionUseCase = new GetAdminSessionUseCase(
  authRepository,
  sessionTokenService,
);

export const logoutAdminUseCase = new LogoutAdminUseCase(
  authRepository,
  sessionTokenService,
);
