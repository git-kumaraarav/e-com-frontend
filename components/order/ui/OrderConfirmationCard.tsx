"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheckCircle,
  faClock,
  faCreditCard,
} from "@fortawesome/free-solid-svg-icons";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { OrderLineItems } from "@/components/order/ui/OrderLineItems";
import { formatShippingAddress } from "@/lib/order-utils";
import type { Order } from "@/types/backend";

export function OrderConfirmationCard({
  order,
  paying,
  error,
  onRetryPayment,
}: {
  order: Order;
  paying: boolean;
  error: string | null;
  onRetryPayment: () => void;
}) {
  const shippingText = formatShippingAddress(order.shipping_address);

  return (
    <Card className="mx-auto max-w-2xl shadow-sm">
      <CardContent className="space-y-5 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-primary">
            <FontAwesomeIcon
              icon={order.is_paid ? faCheckCircle : faClock}
              className="size-6"
              aria-hidden="true"
            />
            <CardTitle className="text-2xl">
              {order.is_paid
                ? "Payment confirmed"
                : "Order created — payment pending"}
            </CardTitle>
          </div>
          <Badge>{order.is_paid ? "Paid" : "Payment pending"}</Badge>
        </div>

        <div className="space-y-1 text-sm">
          <p>
            Order ID: <span className="font-mono">{order.id}</span>
          </p>
          {order.remote_payment_id && (
            <p className="text-muted-foreground">
              Payment ID:{" "}
              <span className="font-mono">{order.remote_payment_id}</span>
            </p>
          )}
          {shippingText && (
            <p className="text-muted-foreground">Ship to: {shippingText}</p>
          )}
        </div>

        {(order.items ?? []).length > 0 && (
          <OrderLineItems items={order.items} bordered />
        )}

        {error && <Alert variant="destructive">{error}</Alert>}

        <div className="flex flex-wrap gap-3 pt-2">
          {!order.is_paid && order.remote_order_id && (
            <Button type="button" disabled={paying} onClick={onRetryPayment}>
              <FontAwesomeIcon
                icon={faCreditCard}
                className="size-4"
                aria-hidden="true"
              />
              {paying ? "Processing payment..." : "Complete payment"}
            </Button>
          )}
          <Link
            href={`/u/orders-and-returns/${order.id}`}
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
