"use client";

import Link from "next/link";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserPlus } from "@fortawesome/free-solid-svg-icons";
import GoogleSignInButton from "@/components/auth/ui/GoogleSignInButton";
import AuthDivider from "@/components/auth/ui/AuthDivider";
import { useAuthForm } from "@/components/auth/logic/useAuthForm";

export default function AuthForm() {
  const { state, formAction, pending } = useAuthForm();

  return (
    <Card className="w-full max-w-md shadow-lg">
      <form action={formAction}>
        <CardContent className="space-y-layout p-card">
          <CardTitle className="text-center text-2xl">Create an account</CardTitle>
          <GoogleSignInButton />
          <AuthDivider />
          <div className="space-y-1">
            <Input required name="name" placeholder="Full name" />
            {state.errors.name && (
              <p className="text-xs text-destructive">{state.errors.name}</p>
            )}
          </div>
          <div className="space-y-1">
            <Input
              required
              name="email"
              type="email"
              defaultValue={state.email ?? ""}
              placeholder="Email"
            />
            {state.errors.email && (
              <p className="text-xs text-destructive">{state.errors.email}</p>
            )}
          </div>
          <div className="space-y-1">
            <Input
              required
              name="password"
              type="password"
              minLength={8}
              placeholder="Password (min. 8 characters)"
            />
            {state.errors.password && (
              <p className="text-xs text-destructive">{state.errors.password}</p>
            )}
          </div>
          <div className="space-y-1">
            <Input
              required
              name="password_confirmation"
              type="password"
              minLength={8}
              placeholder="Confirm password"
            />
            {state.errors.password_confirmation && (
              <p className="text-xs text-destructive">
                {state.errors.password_confirmation}
              </p>
            )}
          </div>
          {state.errors.major && (
            <Alert variant="destructive">{state.errors.major}</Alert>
          )}
          <Button type="submit" disabled={pending} className="w-full">
            <FontAwesomeIcon icon={faUserPlus} className="size-4" aria-hidden="true" />
            {pending ? "Creating account..." : "Register"}
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link className="font-medium text-primary hover:underline" href="/login">
              Login
            </Link>
          </p>
        </CardContent>
      </form>
    </Card>
  );
}
