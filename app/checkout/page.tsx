import { Suspense } from "react";
import { connection } from "next/server";
import { listAddresses } from "@/lib/api";
import { CheckoutView } from "@/components/order/ui/CheckoutView";
import type { Address } from "@/types/backend";

export const instant = false;

async function CheckoutContent() {
  await connection();
  let addresses: Address[] = [];
  let addressLoadError: string | null = null;

  try {
    addresses = await listAddresses();
  } catch (error) {
    console.error("Unable to load addresses for checkout:", error);
    addressLoadError = "Unable to load your saved addresses right now.";
  }

  return (
    <CheckoutView
      initialAddresses={addresses}
      addressLoadError={addressLoadError}
    />
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-96 items-center justify-center">
          <span className="size-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
