"use client";

import Link from "next/link";
import Image from "next/image";
import { useStore } from "@/lib/store";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faTrash } from "@fortawesome/free-solid-svg-icons";

export default function CartView() {
  const {
    cart,
    cartTotal,
    updateQuantity,
    removeFromCart,
    collectionError,
  } = useStore();

  if (!cart.length) {
    return (
      <div className="space-y-4">
        {collectionError && (
          <Alert variant="destructive">{collectionError}</Alert>
        )}
        <Card className="py-20">
          <CardContent className="text-center">
            <h1 className="text-3xl font-bold">Your cart is empty</h1>
            <p className="py-4 text-muted-foreground">
              Add products to start your order.
            </p>
            <Link
              href="/"
              className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90"
            >
              Continue shopping
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="grid gap-layout lg:grid-cols-3">
      {collectionError && (
        <Alert variant="destructive" className="lg:col-span-3">
          {collectionError}
        </Alert>
      )}
      <div className="space-y-layout lg:col-span-2">
        {cart.map((item) => (
          <Card
            key={item.variantId}
            className="flex flex-row items-center gap-4 p-4 shadow"
          >
            <Image
              src={item.image}
              alt={item.title}
              width={96}
              height={96}
              className="h-24 w-24 rounded-md bg-muted object-contain"
            />
            <CardContent className="flex-1 space-y-2 p-2">
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="text-base">
                  <Link
                    href={`/${item.category}/${item.slug}`}
                    className="hover:underline"
                  >
                    {item.title}
                  </Link>
                </CardTitle>
                <Badge>Size: {item.size}</Badge>
              </div>
              <p className="text-sm font-medium text-muted-foreground">
                ₹{item.price.toFixed(2)} each
              </p>
              <div className="flex items-center gap-2">
                <Input
                  className="h-9 w-20"
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) =>
                    updateQuantity(
                      item.variantId,
                      Math.max(1, Number(e.target.value) || 1),
                    )
                  }
                  aria-label={`Quantity for ${item.title} (${item.size})`}
                />
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-destructive"
                  onClick={() => removeFromCart(item.variantId)}
                >
                  <FontAwesomeIcon
                    icon={faTrash}
                    className="size-4"
                    aria-hidden="true"
                  />
                  Remove
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card className="h-fit shadow">
        <CardContent className="space-y-4">
          <CardTitle>Order summary</CardTitle>
          <div className="flex justify-between">
            <span>Total</span>
            <strong>₹{cartTotal.toFixed(2)}</strong>
          </div>
          <Link
            href="/checkout"
            className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90"
          >
            <FontAwesomeIcon
              icon={faArrowRight}
              className="size-4"
              aria-hidden="true"
            />
            Checkout
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
