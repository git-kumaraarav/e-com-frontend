"use client";

import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useState } from "react";
import { Alert } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import GoogleSignInButton from "@/components/auth/ui/GoogleSignInButton";
import AuthDivider from "@/components/auth/ui/AuthDivider";
import { useStore } from "@/lib/store";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRightToBracket } from "@fortawesome/free-solid-svg-icons";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawCallbackUrl = searchParams.get("callbackUrl");
  const callbackUrl =
    rawCallbackUrl && rawCallbackUrl.startsWith("/") && !rawCallbackUrl.startsWith("//")
      ? rawCallbackUrl
      : "/";
  const verified = searchParams.get("verified") === "1";
  const reset = searchParams.get("reset") === "1";

  const { syncAuthenticatedState } = useStore();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setPending(true);

    const formData = new FormData(event.currentTarget);
    try {
      const result = await signIn("credentials", {
        email: String(formData.get("email") ?? ""),
        password: String(formData.get("password") ?? ""),
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid email or password.");
        return;
      }

      await syncAuthenticatedState();
      router.push(callbackUrl);
    } catch (err) {
      console.error("Login failed:", err);
      setError("Unable to sign in. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="flex min-h-96 items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg space-y-layout rounded-lg border bg-card p-card shadow-sm"
      >
        {verified && (
          <Alert>Your email has been verified. Sign in to continue.</Alert>
        )}
        {reset && (
          <Alert>Your password has been reset. Sign in with your new password.</Alert>
        )}
        {error && <Alert variant="destructive">{error}</Alert>}
        <div className="flex flex-col justify-center gap-3">
          <GoogleSignInButton callbackUrl={callbackUrl} />
          <AuthDivider />
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="alice@example.com"
            className="bg-secondary"
            required
          />
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="text-sm font-medium">
              Password
            </label>
            <Link
              href="/forgot-password"
              className="text-xs font-medium text-primary hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            className="bg-secondary"
            required
          />
          <Button type="submit" disabled={pending} className="mt-2 w-full">
            {pending ? (
              <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
            ) : (
              <>
                <FontAwesomeIcon
                  icon={faRightToBracket}
                  className="size-4"
                  aria-hidden="true"
                />
                Login
              </>
            )}
          </Button>
          <div className="flex items-center justify-between pt-2 text-xs text-muted-foreground">
            <Link href="/verify-email" className="hover:text-primary hover:underline">
              Verify pending email
            </Link>
            <Link href="/register" className="font-medium text-primary hover:underline">
              Create an account
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
}

export default function LoginScreen() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-96 items-center justify-center">
          <span className="size-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
