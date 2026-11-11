"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";

export function useGoogleSignIn(callbackUrl: string) {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSignIn() {
    setError(null);
    setPending(true);

    try {
      await signIn("google", { callbackUrl });
    } catch (error) {
      console.error("Google sign-in failed:", error);
      setError("Unable to sign in with Google.");
    } finally {
      setPending(false);
    }
  }

  return { error, pending, handleSignIn };
}
