"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { AddressForm } from "@/components/account/ui/AddressForm";
import type { Address } from "@/types/backend";

export function AddressBook({
  initialAddresses,
}: {
  initialAddresses: Address[];
}) {
  const [addresses, setAddresses] = useState<Address[]>(initialAddresses);

  const handleCreated = (created: Address) => {
    setAddresses((prev) => {
      const normalized = created.is_default
        ? prev.map((item) => ({ ...item, is_default: false }))
        : prev;
      return [created, ...normalized.filter((item) => item.id !== created.id)];
    });
  };

  return (
    <div className="space-y-layout">
      <Card className="shadow-sm">
        <CardContent className="space-y-layout p-card">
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
                <div
                  key={address.id}
                  className="rounded-lg border border-border bg-muted/30 p-4 text-sm"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold">{address.name}</p>
                    {address.is_default && <Badge>Default</Badge>}
                  </div>
                  <p className="mt-1 text-muted-foreground">{address.street}</p>
                  <p className="text-muted-foreground">
                    {address.city}, {address.state} {address.postal_code}
                  </p>
                  <p className="text-muted-foreground">{address.country}</p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardContent className="space-y-layout p-card">
          <CardTitle className="text-xl">Add a new address</CardTitle>
          <AddressForm onCreated={handleCreated} />
        </CardContent>
      </Card>
    </div>
  );
}
