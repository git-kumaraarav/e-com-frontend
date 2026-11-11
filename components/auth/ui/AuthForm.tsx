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
        <CardContent className="space-y-4 p-6">
          <CardTitle className="text-center text-2xl">Create an account</CardTitle>
          <GoogleSignInButton />
          <AuthDivider />
          <Input required name="name" placeholder="Full name" />
          <Input required name="email" type="email" placeholder="Email" />
          <Input required name="password" type="password" minLength={8} placeholder="Password" />
          <Input required name="password_confirmation" type="password" minLength={8} placeholder="Confirm password" />
          {state.errors.major && <Alert variant="destructive">{state.errors.major}</Alert>}
          <Button type="submit" disabled={pending} className="w-full">
            <FontAwesomeIcon icon={faUserPlus} className="size-4" aria-hidden="true" />
            {pending ? "Creating account..." : "Register"}
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link className="font-medium text-primary hover:underline" href="/login">Login</Link>
          </p>
        </CardContent>
      </form>
    </Card>
  );
}
