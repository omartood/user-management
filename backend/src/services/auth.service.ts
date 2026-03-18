import { PrismaClient } from "@prisma/client";
import { hashPassword, verifyPassword, signAccessToken, signRefreshToken, verifyToken } from "../utils";
import type { AuthUser } from "../types";
import { conflict, unauthorized } from "../errors";
import type { RegisterInput, LoginInput } from "../validators/auth.validator";
import { config } from "../config";

const prisma = new PrismaClient();

export interface AuthResult {
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
  expiresIn: string;
}

export async function register(input: RegisterInput): Promise<AuthResult> {
  const existing = await prisma.user.findUnique({ where: { email: input.email } });
  if (existing) {
    throw conflict("Email already registered");
  }
  const passwordHash = await hashPassword(input.password);
  const user = await prisma.user.create({
    data: {
      email: input.email,
      passwordHash,
      name: input.name ?? null,
    },
  });
  const payload = { sub: user.id, email: user.email, role: user.role };
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);
  const expiresMs = parseExpiry(config.jwtAccessExpiresIn);
  await prisma.refreshToken.create({
    data: {
      token: refreshToken,
      userId: user.id,
      expiresAt: new Date(Date.now() + parseExpiry(config.jwtRefreshExpiresIn)),
    },
  });
  return {
    user: toAuthUser(user),
    accessToken,
    refreshToken,
    expiresIn: config.jwtAccessExpiresIn,
  };
}

export async function login(input: LoginInput): Promise<AuthResult> {
  const user = await prisma.user.findUnique({ where: { email: input.email } });
  if (!user || !(await verifyPassword(input.password, user.passwordHash))) {
    throw unauthorized("Invalid email or password");
  }
  const payload = { sub: user.id, email: user.email, role: user.role };
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);
  await prisma.refreshToken.create({
    data: {
      token: refreshToken,
      userId: user.id,
      expiresAt: new Date(Date.now() + parseExpiry(config.jwtRefreshExpiresIn)),
    },
  });
  return {
    user: toAuthUser(user),
    accessToken,
    refreshToken,
    expiresIn: config.jwtAccessExpiresIn,
  };
}

export async function refresh(refreshToken: string): Promise<AuthResult> {
  const stored = await prisma.refreshToken.findUnique({
    where: { token: refreshToken },
    include: { user: true },
  });
  if (!stored || stored.expiresAt < new Date()) {
    if (stored) await prisma.refreshToken.delete({ where: { id: stored.id } }).catch(() => {});
    throw unauthorized("Invalid or expired refresh token");
  }
  let payload;
  try {
    payload = verifyToken(refreshToken);
  } catch {
    await prisma.refreshToken.delete({ where: { id: stored.id } }).catch(() => {});
    throw unauthorized("Invalid refresh token");
  }
  if (payload.type !== "refresh" || payload.sub !== stored.userId) {
    await prisma.refreshToken.delete({ where: { id: stored.id } }).catch(() => {});
    throw unauthorized("Invalid refresh token");
  }
  await prisma.refreshToken.delete({ where: { id: stored.id } });
  const user = stored.user;
  const newPayload = { sub: user.id, email: user.email, role: user.role };
  const accessToken = signAccessToken(newPayload);
  const newRefreshToken = signRefreshToken(newPayload);
  await prisma.refreshToken.create({
    data: {
      token: newRefreshToken,
      userId: user.id,
      expiresAt: new Date(Date.now() + parseExpiry(config.jwtRefreshExpiresIn)),
    },
  });
  return {
    user: toAuthUser(user),
    accessToken,
    refreshToken: newRefreshToken,
    expiresIn: config.jwtAccessExpiresIn,
  };
}

export async function logout(refreshToken: string | undefined): Promise<void> {
  if (!refreshToken) return;
  await prisma.refreshToken.deleteMany({ where: { token: refreshToken } });
}

function toAuthUser(user: { id: string; email: string; name: string | null; role: string }): AuthUser {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role as AuthUser["role"],
  };
}

function parseExpiry(exp: string): number {
  const match = exp.match(/^(\d+)([smhd])$/);
  if (!match) return 7 * 24 * 60 * 60 * 1000;
  const n = parseInt(match[1], 10);
  const unit = match[2];
  const multipliers: Record<string, number> = { s: 1000, m: 60 * 1000, h: 60 * 60 * 1000, d: 24 * 60 * 60 * 1000 };
  return n * (multipliers[unit] ?? 1000);
}
