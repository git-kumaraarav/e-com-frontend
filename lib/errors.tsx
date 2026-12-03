export class RefreshTokenError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "RefreshTokenError";
  }
}

export class UnauthorizedError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "UnauthorizedError";
  }
}

export class ForbiddenError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ForbiddenError";
  }
}

export class BadRequestError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "BadRequestError";
  }
}

export type FieldErrors = Record<string, string[]>;

export class ApiError extends Error {
  statusCode: number;
  fieldErrors: FieldErrors;
  rawError: unknown;

  constructor(
    message: string,
    statusCode = 400,
    fieldErrors: FieldErrors = {},
    rawError: unknown = null,
  ) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.fieldErrors = fieldErrors;
    this.rawError = rawError;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function toStringArray(value: unknown): string[] {
  if (typeof value === "string") return value ? [value] : [];
  if (Array.isArray(value)) {
    return value
      .flatMap((entry) => toStringArray(entry))
      .filter(Boolean);
  }
  if (isRecord(value)) {
    return Object.values(value).flatMap((entry) => toStringArray(entry));
  }
  return [];
}

/**
 * Normalizes backend error responses matching `ApiError` (`{ detail, code, errors }`)
 * as well as direct DRF validation objects or plain strings.
 */
export function parseCoreError(
  payload: unknown,
  fallbackMessage = "Request failed.",
): { message: string; fieldErrors: FieldErrors; rawError: unknown } {
  if (typeof payload === "string" && payload.trim()) {
    return { message: payload.trim(), fieldErrors: {}, rawError: payload };
  }

  if (Array.isArray(payload)) {
    const messages = toStringArray(payload);
    return {
      message: messages[0] ?? fallbackMessage,
      fieldErrors: {},
      rawError: payload,
    };
  }

  if (isRecord(payload)) {
    const fieldErrors: FieldErrors = {};
    let primaryMessage =
      typeof payload.detail === "string" && payload.detail.trim()
        ? payload.detail.trim()
        : undefined;

    const errorsSource = isRecord(payload.errors) ? payload.errors : payload;

    for (const [key, val] of Object.entries(errorsSource)) {
      if (key === "detail" || key === "code") continue;
      const messages = toStringArray(val);
      if (!messages.length) continue;

      if (key === "message" || key === "non_field_errors" || key === "error") {
        primaryMessage ??= messages[0];
      } else {
        fieldErrors[key] = messages;
        primaryMessage ??= `${key}: ${messages[0]}`;
      }
    }

    return {
      message: primaryMessage ?? fallbackMessage,
      fieldErrors,
      rawError: payload,
    };
  }

  return { message: fallbackMessage, fieldErrors: {}, rawError: payload };
}

export function getUserErrorMessage(
  error: unknown,
  fallback = "Something went wrong. Please try again.",
): string {
  if (error instanceof ApiError) return error.message || fallback;
  if (error instanceof UnauthorizedError) return error.message || "Please sign in to continue.";
  if (error instanceof ForbiddenError) return error.message || "You are not allowed to perform this action.";
  if (error instanceof Error) return error.message || fallback;
  return fallback;
}
