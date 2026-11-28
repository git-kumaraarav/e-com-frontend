import "server-only";

import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import {
  ApiError,
  ForbiddenError,
  parseCoreError,
  UnauthorizedError,
} from "@/lib/errors";
import type { BackendResponseFormat, CursorPage } from "@/types/backend";

export const instant = false;

export type ApiFetchOptions = RequestInit & {
  /**
   * "auto" (default): attach Bearer token if a session exists.
   * "required": require an authenticated session before calling the backend.
   * "none": skip reading the NextAuth session (for public endpoints).
   */
  auth?: "auto" | "required" | "none";
};

export function getBackendBaseUrl(): string {
  const backendUrl =
    process.env.BACKEND_ROOT_URL ?? process.env.NEXT_PUBLIC_API_URL;
  if (!backendUrl) {
    throw new Error("BACKEND_ROOT_URL is not configured.");
  }
  return backendUrl.replace(/\/$/, "");
}

function resolveUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  const base = getBackendBaseUrl();
  return `${base}/${path.replace(/^\//, "")}`;
}

/**
 * Validates that a cursor pagination URL belongs to the configured backend origin
 * and optionally matches an expected API path prefix (e.g. "/api/products/").
 */
export function resolveCursorUrl(
  cursorUrl: string,
  expectedPathPrefix?: string,
): string {
  const base = getBackendBaseUrl();
  const baseUrl = new URL(base);
  const parsed = /^https?:\/\//.test(cursorUrl)
    ? new URL(cursorUrl)
    : new URL(cursorUrl.startsWith("/") ? cursorUrl : `/${cursorUrl}`, baseUrl);

  if (parsed.origin !== baseUrl.origin) {
    throw new Error("Invalid pagination cursor URL origin.");
  }
  if (expectedPathPrefix && !parsed.pathname.startsWith(expectedPathPrefix)) {
    throw new Error("Invalid pagination cursor URL path.");
  }
  return parsed.toString();
}

export default async function apiFetch<T>(
  path: string,
  options: ApiFetchOptions = {},
): Promise<T> {
  const { auth = "auto", ...requestInit } = options;

  let accessToken: string | undefined;
  if (auth !== "none") {
    const session = await getServerSession(authOptions);
    accessToken = session?.accessToken;
    if (auth === "required" && !accessToken) {
      throw new UnauthorizedError("Please log in to continue.");
    }
  }

  const headers = new Headers(requestInit.headers);
  headers.set("Accept", "application/json");

  if (
    requestInit.body &&
    !(requestInit.body instanceof FormData) &&
    !headers.has("Content-Type")
  ) {
    headers.set("Content-Type", "application/json");
  }

  if (accessToken) {
    headers.set("Authorization", `Bearer ${accessToken}`);
  }

  const response = await fetch(resolveUrl(path), {
    ...requestInit,
    headers,
    cache: requestInit.cache ?? "no-store",
  });

  if (response.status === 204) {
    return undefined as T;
  }

  const contentType = response.headers.get("content-type") ?? "";
  let parsedBody: unknown = null;
  if (contentType.includes("application/json")) {
    try {
      parsedBody = await response.json();
    } catch {
      parsedBody = null;
    }
  } else {
    const text = await response.text();
    parsedBody = text || null;
  }

  if (response.status === 401) {
    const parsed = parseCoreError(parsedBody, "Please log in to continue.");
    throw new UnauthorizedError(parsed.message);
  }

  if (response.status === 403) {
    const parsed = parseCoreError(
      parsedBody,
      "You do not have permission to perform this action.",
    );
    throw new ForbiddenError(parsed.message);
  }

  const envelopeFailed =
    parsedBody &&
    typeof parsedBody === "object" &&
    "status" in parsedBody &&
    (parsedBody as BackendResponseFormat).status === false;

  if (!response.ok || envelopeFailed) {
    const fallback = `API request failed (${response.status}): ${response.statusText || "Error"}`;
    const parsed = parseCoreError(parsedBody, fallback);
    throw new ApiError(
      parsed.message,
      response.status,
      parsed.fieldErrors,
      parsed.rawError,
    );
  }

  return parsedBody as T;
}

export function unwrap<T>(response: T | BackendResponseFormat<T>): T {
  if (
    response &&
    typeof response === "object" &&
    "data" in response &&
    (response as BackendResponseFormat<T>).data !== undefined
  ) {
    return (response as BackendResponseFormat<T>).data as T;
  }
  return response as T;
}

export function unwrapPage<T>(
  response: CursorPage<T> | BackendResponseFormat<CursorPage<T>>,
): CursorPage<T> {
  return unwrap(response);
}
