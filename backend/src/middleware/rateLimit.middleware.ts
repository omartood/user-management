import rateLimit from "express-rate-limit";
import { config } from "../config";

const isProd = config.nodeEnv === "production";

export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { code: "RATE_LIMIT", message: "Too many attempts, try again later" },
  standardHeaders: true,
  legacyHeaders: false,
  skip: () => !isProd,
});

export const apiRateLimiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 100,
  message: { code: "RATE_LIMIT", message: "Too many requests" },
  standardHeaders: true,
  legacyHeaders: false,
  skip: () => !isProd,
});
