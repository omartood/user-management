import { Request, Response, NextFunction } from "express";
import { AppError, ErrorCodes } from "../errors";
import { config } from "../config";

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ code: err.code, message: err.message });
    return;
  }

  // Log detailed error on the server for developers/ops
  // (but do not leak raw error details to the client)
  // eslint-disable-next-line no-console
  console.error(err);

  const isProd = config.nodeEnv === "production";
  const message = isProd
    ? "Internal server error"
    : "Unexpected server error. Please try again later.";
  const stack = isProd ? undefined : (err as Error).stack;

  res.status(500).json({
    code: ErrorCodes.INTERNAL,
    message,
    ...(stack && { stack }),
  });
}
