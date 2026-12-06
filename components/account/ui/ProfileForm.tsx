"use client";

import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useProfileForm } from "@/components/account/logic/useProfileForm";
import type { BackendUser } from "@/types/backend";

export function ProfileForm({ initialUser }: { initialUser: BackendUser }) {
  const { state, formAction, pending } = useProfileForm(initialUser);
  const user = state.user ?? initialUser;

  return (
    <Card className="shadow-sm">
      <form action={formAction}>
        <CardContent className="space-y-layout p-card">
          <div>
            <CardTitle className="text-xl">Profile details</CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">
              Manage your account name and email address.
            </p>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="profile-name">Full name</Label>
            <Input
              id="profile-name"
              name="name"
              required
              defaultValue={user.name ?? ""}
              placeholder="Your name"
            />
            {state.errors.name && (
              <p className="text-xs text-destructive">{state.errors.name}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="profile-email">Email</Label>
            <Input
              id="profile-email"
              name="email"
              type="email"
              required
              defaultValue={user.email}
              placeholder="alice@example.com"
            />
            {state.errors.email && (
              <p className="text-xs text-destructive">{state.errors.email}</p>
            )}
          </div>

          {state.errors.major && (
            <Alert variant="destructive">{state.errors.major}</Alert>
          )}
          {state.saved && state.message && <Alert>{state.message}</Alert>}

          <Button type="submit" disabled={pending}>
            {pending ? "Saving..." : "Save changes"}
          </Button>
        </CardContent>
      </form>
    </Card>
  );
}
