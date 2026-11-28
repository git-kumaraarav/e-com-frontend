import "server-only";

import apiFetch, { unwrap } from "@/components/utils/apiFetch";
import type { BackendResponseFormat, BackendUser } from "@/types/backend";

export const registerUser = async (payload: {
  name: string;
  email: string;
  password: string;
}) =>
  unwrap(
    await apiFetch<Record<string, unknown> | BackendResponseFormat<Record<string, unknown>>>(
      "/api/auth/register/",
      {
        method: "POST",
        body: JSON.stringify(payload),
        auth: "none",
      },
    ),
  );

export const verifyEmailOtp = async (payload: { email: string; otp: string }) =>
  unwrap(
    await apiFetch<Record<string, unknown> | BackendResponseFormat<Record<string, unknown>>>(
      "/api/auth/verify-email/",
      {
        method: "POST",
        body: JSON.stringify(payload),
        auth: "none",
      },
    ),
  );

export const resendOtp = async (payload: { email: string }) =>
  unwrap(
    await apiFetch<Record<string, unknown> | BackendResponseFormat<Record<string, unknown>>>(
      "/api/auth/resend-otp/",
      {
        method: "POST",
        body: JSON.stringify(payload),
        auth: "none",
      },
    ),
  );

export const forgotPassword = async (payload: { email: string }) =>
  unwrap(
    await apiFetch<Record<string, unknown> | BackendResponseFormat<Record<string, unknown>>>(
      "/api/auth/forgot-password/",
      {
        method: "POST",
        body: JSON.stringify(payload),
        auth: "none",
      },
    ),
  );

export const resetPassword = async (payload: {
  email: string;
  otp: string;
  new_password: string;
}) =>
  unwrap(
    await apiFetch<Record<string, unknown> | BackendResponseFormat<Record<string, unknown>>>(
      "/api/auth/reset-password/",
      {
        method: "POST",
        body: JSON.stringify(payload),
        auth: "none",
      },
    ),
  );

export const getCurrentUser = async (): Promise<BackendUser> =>
  unwrap(
    await apiFetch<BackendUser | BackendResponseFormat<BackendUser>>(
      "/api/auth/me/",
      { auth: "required" },
    ),
  );

export const updateCurrentUser = async (
  body: Partial<Pick<BackendUser, "name" | "email">>,
): Promise<BackendUser> =>
  unwrap(
    await apiFetch<BackendUser | BackendResponseFormat<BackendUser>>(
      "/api/auth/me/",
      {
        method: "PATCH",
        body: JSON.stringify(body),
        auth: "required",
      },
    ),
  );
