"use server";

import {
  forgotPassword,
  registerUser,
  resendOtp,
  resetPassword,
  verifyEmailOtp,
} from "@/lib/api";
import { ApiError, getUserErrorMessage } from "@/lib/errors";
import type { AuthFormState, OtpActionState } from "@/types/auth";

function mapFieldErrors(error: unknown) {
  if (!(error instanceof ApiError)) return {};
  return {
    name: error.fieldErrors.name?.[0],
    email: error.fieldErrors.email?.[0],
    password: error.fieldErrors.password?.[0] ?? error.fieldErrors.new_password?.[0],
    otp: error.fieldErrors.otp?.[0],
  };
}

export async function registerAction(
  _initialState: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const passwordConfirmation = String(
    formData.get("password_confirmation") ?? "",
  );

  if (password.length < 8) {
    return {
      errors: { password: "Password must be at least 8 characters." },
      email,
    };
  }
  if (password !== passwordConfirmation) {
    return {
      errors: { password_confirmation: "Passwords do not match." },
      email,
    };
  }

  try {
    await registerUser({ name, email, password });
    return {
      errors: {},
      registered: true,
      email,
      message: "Check your email for a verification OTP.",
    };
  } catch (error) {
    console.error("Registration failed:", error);
    return {
      email,
      errors: {
        ...mapFieldErrors(error),
        major: getUserErrorMessage(error, "Unable to create your account."),
      },
    };
  }
}

export async function verifyEmailAction(
  _initialState: OtpActionState,
  formData: FormData,
): Promise<OtpActionState> {
  const email = String(formData.get("email") ?? "").trim();
  const otp = String(formData.get("otp") ?? "").trim();

  if (!email || !otp) {
    return {
      email,
      errors: {
        email: !email ? "Email is required." : undefined,
        otp: !otp ? "OTP code is required." : undefined,
      },
    };
  }

  try {
    await verifyEmailOtp({ email, otp });
    return {
      errors: {},
      verified: true,
      email,
      message: "Email verified successfully. You can now sign in.",
    };
  } catch (error) {
    console.error("Email verification failed:", error);
    return {
      email,
      errors: {
        ...mapFieldErrors(error),
        major: getUserErrorMessage(error, "Invalid or expired OTP."),
      },
    };
  }
}

export async function resendOtpAction(
  email: string,
): Promise<{ ok: boolean; message: string }> {
  const cleanEmail = email.trim();
  if (!cleanEmail) {
    return { ok: false, message: "Please enter your email address first." };
  }

  try {
    await resendOtp({ email: cleanEmail });
    return { ok: true, message: "A new OTP has been sent to your email." };
  } catch (error) {
    console.error("Resend OTP failed:", error);
    return {
      ok: false,
      message: getUserErrorMessage(error, "Unable to resend OTP right now."),
    };
  }
}

export async function forgotPasswordAction(
  _initialState: OtpActionState,
  formData: FormData,
): Promise<OtpActionState> {
  const email = String(formData.get("email") ?? "").trim();
  if (!email) {
    return { errors: { email: "Email is required." } };
  }

  try {
    await forgotPassword({ email });
    return {
      errors: {},
      sent: true,
      email,
      message: "If an account exists, a password reset OTP has been sent.",
    };
  } catch (error) {
    console.error("Forgot password request failed:", error);
    return {
      email,
      errors: {
        ...mapFieldErrors(error),
        major: getUserErrorMessage(
          error,
          "Unable to send password reset instructions.",
        ),
      },
    };
  }
}

export async function resetPasswordAction(
  _initialState: OtpActionState,
  formData: FormData,
): Promise<OtpActionState> {
  const email = String(formData.get("email") ?? "").trim();
  const otp = String(formData.get("otp") ?? "").trim();
  const newPassword = String(formData.get("new_password") ?? "");
  const confirmPassword = String(formData.get("confirm_password") ?? "");

  if (newPassword.length < 8) {
    return {
      email,
      sent: true,
      errors: { password: "New password must be at least 8 characters." },
    };
  }
  if (newPassword !== confirmPassword) {
    return {
      email,
      sent: true,
      errors: { password_confirmation: "Passwords do not match." },
    };
  }

  try {
    await resetPassword({ email, otp, new_password: newPassword });
    return {
      errors: {},
      sent: true,
      reset: true,
      email,
      message: "Your password has been reset. You can now sign in.",
    };
  } catch (error) {
    console.error("Password reset failed:", error);
    return {
      email,
      sent: true,
      errors: {
        ...mapFieldErrors(error),
        major: getUserErrorMessage(error, "Unable to reset your password."),
      },
    };
  }
}
