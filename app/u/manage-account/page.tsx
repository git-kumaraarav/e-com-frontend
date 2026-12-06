import { Suspense } from "react";
import { connection } from "next/server";
import { Alert } from "@/components/ui/alert";
import { listAddresses, getCurrentUser } from "@/lib/api";
import { ProfileForm } from "@/components/account/ui/ProfileForm";
import { AddressBook } from "@/components/account/ui/AddressBook";
import type { Address, BackendUser } from "@/types/backend";

export const instant = false;

async function ManageAccountContent() {
  await connection();
  let user: BackendUser | null = null;
  let addresses: Address[] = [];
  let loadError: string | null = null;

  try {
    [user, addresses] = await Promise.all([getCurrentUser(), listAddresses()]);
  } catch (error) {
    console.error("Unable to load account details:", error);
    loadError = "Unable to load your account details right now.";
  }

  if (loadError || !user) {
    return <Alert variant="destructive">{loadError ?? "Account unavailable."}</Alert>;
  }

  return (
    <div className="space-y-section">
      <div>
        <h1 className="font-heading text-3xl font-semibold">Manage account</h1>
        <p className="mt-1 text-muted-foreground">
          Update your profile information and shipping addresses.
        </p>
      </div>
      <div className="grid gap-section lg:grid-cols-3">
        <div className="lg:col-span-1">
          <ProfileForm initialUser={user} />
        </div>
        <div className="lg:col-span-2">
          <AddressBook initialAddresses={addresses} />
        </div>
      </div>
    </div>
  );
}

export default function ManageAccountPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-96 items-center justify-center">
          <span className="size-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      }
    >
      <ManageAccountContent />
    </Suspense>
  );
}
