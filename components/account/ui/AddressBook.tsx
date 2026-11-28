"use client";

import { useState } from "react";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { AddressCard } from "@/components/account/ui/AddressCard";
import { AddressForm } from "@/components/account/ui/AddressForm";
import { mergeCreatedAddress } from "@/lib/address-utils";
import type { Address } from "@/types/backend";

export function AddressBook({
  initialAddresses,
}: {
  initialAddresses: Address[];
}) {
  const [addresses, setAddresses] = useState<Address[]>(initialAddresses);

  const handleCreated = (created: Address) => {
    setAddresses((prev) => mergeCreatedAddress(prev, created));
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-sm">
        <CardContent className="space-y-4 p-6">
          <div>
            <CardTitle className="text-xl">Saved addresses</CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">
              Addresses available for your orders and checkout.
            </p>
          </div>

          {addresses.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              You have not added any addresses yet.
            </p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {addresses.map((address) => (
                <AddressCard key={address.id} address={address} />
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardContent className="space-y-4 p-6">
          <CardTitle className="text-xl">Add a new address</CardTitle>
          <AddressForm onCreated={handleCreated} />
        </CardContent>
      </Card>
    </div>
  );
}
