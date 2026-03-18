import jwt from "jsonwebtoken";
import type { JwtPayload } from "../types";
import { config } from "../config";

export function signAccessToken(payload: Omit<JwtPayload, "type" | "iat" | "exp">): string {
  return jwt.sign(
    { ...payload, type: "access" },
    config.jwtSecret,
    { expiresIn: config.jwtAccessExpiresIn } as jwt.SignOptions
  );
}

export function signRefreshToken(payload: Omit<JwtPayload, "type" | "iat" | "exp">): string {
  return jwt.sign(
    { ...payload, type: "refresh" },
    config.jwtSecret,
    { expiresIn: config.jwtRefreshExpiresIn } as jwt.SignOptions
  );
}

export function verifyToken(token: string): JwtPayload {
  return jwt.verify(token, config.jwtSecret) as JwtPayload;
}
