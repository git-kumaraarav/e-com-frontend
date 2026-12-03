import "server-only";

import apiFetch from "@/components/utils/apiFetch";
import type { components } from "@/types/api.d";
import type { BackendUser } from "@/types/backend";

export const registerUser = (payload: {
  name: string;
  email: string;
  password: string;
}) =>
  apiFetch<components["schemas"]["UserRegistration"]>("/api/auth/register/", {
    method: "POST",
    body: JSON.stringify(payload),
    auth: "none",
  });

export const verifyEmailOtp = (payload: { email: string; otp: string }) =>
  apiFetch<components["schemas"]["VerifyEmailResponse"]>(
    "/api/auth/verify-email/",
    {
      method: "POST",
      body: JSON.stringify(payload),
      auth: "none",
    },
  );

export const resendOtp = (payload: { email: string }) =>
  apiFetch<components["schemas"]["ResendOTPResponse"]>(
    "/api/auth/resend-otp/",
    {
      method: "POST",
      body: JSON.stringify(payload),
      auth: "none",
    },
  );

export const forgotPassword = (payload: { email: string }) =>
  apiFetch<components["schemas"]["ForgotPasswordResponse"]>(
    "/api/auth/forgot-password/",
    {
      method: "POST",
      body: JSON.stringify(payload),
      auth: "none",
    },
  );

export const resetPassword = (payload: {
  email: string;
  otp: string;
  new_password: string;
}) =>
  apiFetch<components["schemas"]["ResetPasswordResponse"]>(
    "/api/auth/reset-password/",
    {
      method: "POST",
      body: JSON.stringify(payload),
      auth: "none",
    },
  );

export const getCurrentUser = (): Promise<BackendUser> =>
  apiFetch<BackendUser>("/api/auth/me/", { auth: "required" });

export const updateCurrentUser = (
  body: components["schemas"]["PatchedUserProfile"],
): Promise<BackendUser> =>
  apiFetch<BackendUser>("/api/auth/me/", {
    method: "PATCH",
    body: JSON.stringify(body),
    auth: "required",
  });
