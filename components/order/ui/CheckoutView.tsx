"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCreditCard, faPlus } from "@fortawesome/free-solid-svg-icons";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { AddressCard } from "@/components/account/ui/AddressCard";
import { AddressForm } from "@/components/account/ui/AddressForm";
import { OrderConfirmationCard } from "@/components/order/ui/OrderConfirmationCard";
import { useCheckout } from "@/components/order/logic/useCheckout";
import type { Address } from "@/types/backend";

export function CheckoutView({
  initialAddresses,
  addressLoadError,
}: {
  initialAddresses: Address[];
  addressLoadError?: string | null;
}) {
  const {
    cart,
    cartTotal,
    addresses,
    selectedAddressId,
    setSelectedAddressId,
    showAddAddress,
    setShowAddAddress,
    loading,
    paying,
    error,
    activeOrder,
    handleAddressCreated,
    submitCheckout,
    retryPayment,
  } = useCheckout(initialAddresses);

  if (activeOrder) {
    return (
      <OrderConfirmationCard
        order={activeOrder}
        paying={paying}
        error={error}
        onRetryPayment={retryPayment}
      />
    );
  }

  if (!cart.length) {
    return (
      <Alert>
        Your cart is empty.{" "}
        <Link href="/" className="font-medium text-primary hover:underline">
          Continue shopping
        </Link>
      </Alert>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <Card className="shadow-sm">
          <CardContent className="space-y-5 p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle className="text-2xl">Shipping address</CardTitle>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setShowAddAddress((prev) => !prev)}
              >
                <FontAwesomeIcon
                  icon={faPlus}
                  className="size-3.5"
                  aria-hidden="true"
                />
                {showAddAddress ? "Close form" : "Add new address"}
              </Button>
            </div>

            {addressLoadError && (
              <Alert variant="destructive">{addressLoadError}</Alert>
            )}

            {addresses.length > 0 && (
              <div className="grid gap-3 sm:grid-cols-2">
                {addresses.map((address) => (
                  <AddressCard
                    key={address.id}
                    address={address}
                    selected={address.id === selectedAddressId}
                    onSelect={setSelectedAddressId}
                  />
                ))}
              </div>
            )}

            {showAddAddress && (
              <div className="border-t border-border pt-4">
                <h3 className="mb-3 text-base font-semibold">
                  New shipping address
                </h3>
                <AddressForm
                  onCreated={handleAddressCreated}
                  submitLabel="Save & use address"
                />
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardContent className="space-y-3 p-6">
            <CardTitle className="text-xl">Order items</CardTitle>
            <ul className="divide-y divide-border text-sm">
              {cart.map((item) => (
                <li
                  key={item.variantId}
                  className="flex items-center justify-between gap-4 py-3"
                >
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="text-xs text-muted-foreground">
                      Size: {item.size} &middot; Qty: {item.quantity}
                    </p>
                  </div>
                  <p className="font-semibold">
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card className="h-fit shadow-sm">
        <CardContent className="space-y-4 p-6">
          <CardTitle>Order summary</CardTitle>
          <div className="flex items-center justify-between border-t border-border pt-3">
            <span className="text-muted-foreground">Total</span>
            <p className="text-2xl font-bold">₹{cartTotal.toFixed(2)}</p>
          </div>
          {error && <Alert variant="destructive">{error}</Alert>}
          <Button
            type="button"
            disabled={loading || paying || !selectedAddressId}
            onClick={submitCheckout}
            className="w-full"
          >
            {loading || paying ? (
              <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
            ) : (
              <FontAwesomeIcon
                icon={faCreditCard}
                className="size-4"
                aria-hidden="true"
              />
            )}
            {loading
              ? "Creating order..."
              : paying
                ? "Completing payment..."
                : "Proceed to payment"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
