"use client";

import Link from "next/link";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useVerifyEmailForm } from "@/components/auth/logic/useVerifyEmailForm";

export default function VerifyEmailForm({
  initialEmail = "",
}: {
  initialEmail?: string;
}) {
  const {
    state,
    formAction,
    pending,
    email,
    setEmail,
    resendFeedback,
    resending,
    handleResend,
  } = useVerifyEmailForm(initialEmail);

  return (
    <Card className="w-full max-w-md shadow-lg">
      <form action={formAction}>
        <CardContent className="space-y-layout p-card">
          <CardTitle className="text-center text-2xl">Verify your email</CardTitle>
          <p className="text-center text-sm text-muted-foreground">
            Enter the verification OTP sent to your email address.
          </p>

          <div className="space-y-1.5">
            <Label htmlFor="verify-email">Email</Label>
            <Input
              id="verify-email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="alice@example.com"
            />
            {state.errors.email && (
              <p className="text-xs text-destructive">{state.errors.email}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="verify-otp">Verification OTP</Label>
            <Input
              id="verify-otp"
              name="otp"
              required
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder="Enter OTP"
            />
            {state.errors.otp && (
              <p className="text-xs text-destructive">{state.errors.otp}</p>
            )}
          </div>

          {state.errors.major && (
            <Alert variant="destructive">{state.errors.major}</Alert>
          )}
          {resendFeedback && (
            <Alert variant={resendFeedback.ok ? "default" : "destructive"}>
              {resendFeedback.message}
            </Alert>
          )}

          <Button type="submit" disabled={pending} className="w-full">
            {pending ? "Verifying..." : "Verify email"}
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
    </Card>
  );
}
