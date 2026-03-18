export const ErrorCodes = {
  BAD_REQUEST: "BAD_REQUEST",
  UNAUTHORIZED: "UNAUTHORIZED",
  FORBIDDEN: "FORBIDDEN",
  NOT_FOUND: "NOT_FOUND",
  CONFLICT: "CONFLICT",
  VALIDATION_ERROR: "VALIDATION_ERROR",
  INTERNAL: "INTERNAL_SERVER_ERROR",
} as const;

export type ErrorCode = (typeof ErrorCodes)[keyof typeof ErrorCodes];

export class AppError extends Error {
  constructor(
    public readonly code: ErrorCode,
    message: string,
    public readonly statusCode: number = 500
  ) {
    super(message);
    this.name = "AppError";
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

export function badRequest(message: string): AppError {
  return new AppError(ErrorCodes.BAD_REQUEST, message, 400);
}
export function unauthorized(message = "Unauthorized"): AppError {
  return new AppError(ErrorCodes.UNAUTHORIZED, message, 401);
}
export function forbidden(message = "Forbidden"): AppError {
  return new AppError(ErrorCodes.FORBIDDEN, message, 403);
}
export function notFound(message = "Resource not found"): AppError {
  return new AppError(ErrorCodes.NOT_FOUND, message, 404);
}
export function conflict(message: string): AppError {
  return new AppError(ErrorCodes.CONFLICT, message, 409);
}
export function validationError(message: string): AppError {
  return new AppError(ErrorCodes.VALIDATION_ERROR, message, 400);
}
