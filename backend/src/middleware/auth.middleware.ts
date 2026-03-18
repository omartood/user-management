import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils";
import type { AuthUser, JwtPayload } from "../types";
import { unauthorized, forbidden } from "../errors";
import { Role } from "@prisma/client";

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
      jwtPayload?: JwtPayload;
    }
  }
}

const BEARER_PREFIX = "Bearer ";

export function authMiddleware(req: Request, _res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  if (!header || !header.startsWith(BEARER_PREFIX)) {
    next(unauthorized("Missing or invalid Authorization header"));
    return;
  }
  const token = header.slice(BEARER_PREFIX.length);
  try {
    const payload = verifyToken(token) as JwtPayload;
    if (payload.type !== "access") {
      next(unauthorized("Invalid token type"));
      return;
    }
    req.jwtPayload = payload;
    req.user = {
      id: payload.sub,
      email: payload.email,
      name: null,
      role: payload.role,
    };
    next();
  } catch {
    next(unauthorized("Invalid or expired token"));
  }
}

export function requireRole(...roles: Role[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      next(unauthorized());
      return;
    }
    if (!roles.includes(req.user.role)) {
      next(forbidden("Insufficient permissions"));
      return;
    }
    next();
  };
}
