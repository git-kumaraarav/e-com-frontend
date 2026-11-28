"use client";

import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAddressForm } from "@/components/account/logic/useAddressForm";
import type { Address } from "@/types/backend";

export function AddressForm({
  onCreated,
  submitLabel = "Save address",
}: {
  onCreated?: (address: Address) => void;
  submitLabel?: string;
}) {
  const { formRef, state, formAction, pending } = useAddressForm(onCreated);

  return (
    <form ref={formRef} action={formAction} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="addr-name">Recipient / Address Label</Label>
          <Input
            id="addr-name"
            name="name"
            required
            placeholder="Home / Office / Full name"
          />
          {state.errors.name && (
            <p className="text-xs text-destructive">{state.errors.name}</p>
          )}
        </div>

        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="addr-street">Street address</Label>
          <Input
            id="addr-street"
            name="street"
            required
            placeholder="123 Main St, Apt 4B"
          />
          {state.errors.street && (
            <p className="text-xs text-destructive">{state.errors.street}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="addr-city">City</Label>
          <Input id="addr-city" name="city" required placeholder="Mumbai" />
          {state.errors.city && (
            <p className="text-xs text-destructive">{state.errors.city}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="addr-state">State</Label>
          <Input id="addr-state" name="state" required placeholder="Maharashtra" />
          {state.errors.state && (
            <p className="text-xs text-destructive">{state.errors.state}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="addr-postal">Postal code</Label>
          <Input
            id="addr-postal"
            name="postal_code"
            required
            placeholder="400001"
          />
          {state.errors.postal_code && (
            <p className="text-xs text-destructive">{state.errors.postal_code}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="addr-country">Country</Label>
          <Input
            id="addr-country"
            name="country"
            required
            defaultValue="India"
            placeholder="India"
          />
          {state.errors.country && (
            <p className="text-xs text-destructive">{state.errors.country}</p>
          )}
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          name="is_default"
          className="size-4 rounded border-input"
        />
        <span>Set as default shipping address</span>
      </label>

      {state.errors.major && (
        <Alert variant="destructive">{state.errors.major}</Alert>
      )}
      {state.saved && state.message && <Alert>{state.message}</Alert>}

      <Button type="submit" disabled={pending}>
        {pending ? "Saving address..." : submitLabel}
      </Button>
    </form>
  );
}
