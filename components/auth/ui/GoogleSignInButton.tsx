"use client";

import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGoogle } from "@fortawesome/free-brands-svg-icons";
import { useGoogleSignIn } from "@/components/auth/logic/useGoogleSignIn";

interface GoogleSignInButtonProps {
  callbackUrl?: string;
}

export default function GoogleSignInButton({ callbackUrl = "/" }: GoogleSignInButtonProps) {
  const { error, pending, handleSignIn } = useGoogleSignIn(callbackUrl);

  return (
    <div className="space-y-2">
      <Button
        type="button"
        variant="outline"
        className="w-full"
        disabled={pending}
        onClick={handleSignIn}
      >
        <FontAwesomeIcon icon={faGoogle} className="size-4" aria-hidden="true" />
        {pending ? "Connecting to Google..." : "Continue with Google"}
      </Button>
      {error && (
        <p className="text-center text-sm text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
