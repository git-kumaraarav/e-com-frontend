"use client";

import Link from "next/link";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForgotPasswordForm } from "@/components/auth/logic/useForgotPasswordForm";

export default function ForgotPasswordForm() {
  const {
    email,
    setEmail,
    activeEmail,
    otpSent,
    requestState,
    requestAction,
    requestPending,
    resetState,
    resetAction,
    resetPending,
    resendFeedback,
    resending,
    handleResend,
  } = useForgotPasswordForm();

  return (
    <Card className="w-full max-w-md shadow-lg">
      {!otpSent ? (
        <form action={requestAction}>
          <CardContent className="space-y-layout p-card">
            <CardTitle className="text-center text-2xl">Reset password</CardTitle>
            <p className="text-center text-sm text-muted-foreground">
              Enter your account email and we will send you a password reset OTP.
            </p>
            <div className="space-y-1.5">
              <Label htmlFor="forgot-email">Email</Label>
              <Input
                id="forgot-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="alice@example.com"
              />
              {requestState.errors.email && (
                <p className="text-xs text-destructive">{requestState.errors.email}</p>
              )}
            </div>
            {requestState.errors.major && (
              <Alert variant="destructive">{requestState.errors.major}</Alert>
            )}
            <Button type="submit" disabled={requestPending} className="w-full">
              {requestPending ? "Sending OTP..." : "Send reset OTP"}
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              Remembered your password?{" "}
              <Link className="font-medium text-primary hover:underline" href="/login">
                Back to login
              </Link>
            </p>
          </CardContent>
        </form>
      ) : (
        <form action={resetAction}>
          <CardContent className="space-y-layout p-card">
            <CardTitle className="text-center text-2xl">Enter reset OTP</CardTitle>
            {requestState.message && <Alert>{requestState.message}</Alert>}
            <input type="hidden" name="email" value={activeEmail} />
            <div className="space-y-1.5">
              <Label htmlFor="reset-otp">OTP</Label>
              <Input
                id="reset-otp"
                name="otp"
                required
                inputMode="numeric"
                autoComplete="one-time-code"
                placeholder="Enter OTP"
              />
              {resetState.errors.otp && (
                <p className="text-xs text-destructive">{resetState.errors.otp}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="new-password">New password</Label>
              <Input
                id="new-password"
                name="new_password"
                type="password"
                required
                minLength={8}
                placeholder="Minimum 8 characters"
              />
              {resetState.errors.password && (
                <p className="text-xs text-destructive">{resetState.errors.password}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="confirm-new-password">Confirm new password</Label>
              <Input
                id="confirm-new-password"
                name="confirm_password"
                type="password"
                required
                minLength={8}
                placeholder="Re-enter password"
              />
              {resetState.errors.password_confirmation && (
                <p className="text-xs text-destructive">
                  {resetState.errors.password_confirmation}
                </p>
              )}
            </div>

            {resetState.errors.major && (
              <Alert variant="destructive">{resetState.errors.major}</Alert>
            )}
            {resendFeedback && (
              <Alert variant={resendFeedback.ok ? "default" : "destructive"}>
                {resendFeedback.message}
              </Alert>
            )}

            <Button type="submit" disabled={resetPending} className="w-full">
              {resetPending ? "Resetting..." : "Reset password"}
            </Button>

            <div className="flex items-center justify-between text-sm">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={resending}
                onClick={handleResend}
              >
                {resending ? "Sending..." : "Resend OTP"}
              </Button>
              <Link className="font-medium text-primary hover:underline" href="/login">
                Back to login
              </Link>
            </div>
          </CardContent>
        </form>
      )}
    </Card>
  );
}
