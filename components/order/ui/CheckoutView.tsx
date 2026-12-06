"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheckCircle,
  faClock,
  faCreditCard,
  faPlus,
} from "@fortawesome/free-solid-svg-icons";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { AddressForm } from "@/components/account/ui/AddressForm";
import { useCheckout } from "@/components/order/logic/useCheckout";
import { calculateOrderTotal, formatShippingAddress } from "@/lib/order-utils";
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
    const orderItems = activeOrder.items ?? [];
    const orderTotal = calculateOrderTotal(orderItems);
    const shippingText = formatShippingAddress(activeOrder.shipping_address);

    return (
      <Card className="mx-auto max-w-2xl shadow-sm">
        <CardContent className="space-y-layout p-card">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-primary">
              <FontAwesomeIcon
                icon={activeOrder.is_paid ? faCheckCircle : faClock}
                className="size-6"
                aria-hidden="true"
              />
              <CardTitle className="text-2xl">
                {activeOrder.is_paid
                  ? "Payment confirmed"
                  : "Order created — payment pending"}
              </CardTitle>
            </div>
            <Badge>{activeOrder.is_paid ? "Paid" : "Payment pending"}</Badge>
          </div>

          <div className="space-y-1 text-sm">
            <p>
              Order ID: <span className="font-mono">{activeOrder.id}</span>
            </p>
            {activeOrder.remote_payment_id && (
              <p className="text-muted-foreground">
                Payment ID:{" "}
                <span className="font-mono">
                  {activeOrder.remote_payment_id}
                </span>
              </p>
            )}
            {shippingText && (
              <p className="text-muted-foreground">Ship to: {shippingText}</p>
            )}
          </div>

          {orderItems.length > 0 && (
            <ul className="divide-y divide-border rounded-md border border-border px-4 text-sm">
              {orderItems.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-4 py-2.5"
                >
                  <div>
                    <p className="font-medium">{item.product_name}</p>
                    <p className="text-xs text-muted-foreground">
                      Size: {item.product_size} &middot; Qty: {item.quantity}
                    </p>
                  </div>
                  <p className="font-semibold">
                    ₹{(Number(item.unit_price) * Number(item.quantity)).toFixed(2)}
                  </p>
                </li>
              ))}
              <li className="flex items-center justify-between py-2.5 font-bold">
                <span>Total</span>
                <span>₹{orderTotal.toFixed(2)}</span>
              </li>
            </ul>
          )}

          {error && <Alert variant="destructive">{error}</Alert>}

          <div className="flex flex-wrap gap-3 pt-2">
            {!activeOrder.is_paid && activeOrder.remote_order_id && (
              <Button type="button" disabled={paying} onClick={retryPayment}>
                <FontAwesomeIcon
                  icon={faCreditCard}
                  className="size-4"
                  aria-hidden="true"
                />
                {paying ? "Processing payment..." : "Complete payment"}
              </Button>
            )}
            <Link
              href={`/u/orders-and-returns/${activeOrder.id}`}
              className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90"
            >
              View order details
            </Link>
            <Link
              href="/"
              className="inline-flex h-10 items-center justify-center rounded-md border border-input px-4 py-2 text-sm font-medium hover:bg-muted"
            >
              Continue shopping
            </Link>
          </div>
        </CardContent>
      </Card>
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
    <div className="grid gap-layout lg:grid-cols-3">
      <div className="space-y-layout lg:col-span-2">
        <Card className="shadow-sm">
          <CardContent className="space-y-layout p-card">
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
                {addresses.map((address) => {
                  const selected = address.id === selectedAddressId;
                  return (
                    <button
                      key={address.id}
                      type="button"
                      onClick={() => setSelectedAddressId(address.id)}
                      className={`rounded-lg border p-4 text-left text-sm transition-colors ${
                        selected
                          ? "border-primary bg-primary/5 ring-1 ring-primary"
                          : "border-border hover:bg-muted/40"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold">{address.name}</span>
                        {address.is_default && <Badge>Default</Badge>}
                      </div>
                      <p className="mt-1 text-muted-foreground">
                        {address.street}
                      </p>
                      <p className="text-muted-foreground">
                        {address.city}, {address.state} {address.postal_code}
                      </p>
                      <p className="text-muted-foreground">{address.country}</p>
                    </button>
                  );
                })}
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
          <CardContent className="space-y-layout p-card">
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
        <CardContent className="space-y-layout p-card">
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
