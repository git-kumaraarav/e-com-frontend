import Link from "next/link";
import { connection } from "next/server";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { PayOrderButton } from "@/components/order/ui/PayOrderButton";
import { getOrderHistory } from "@/lib/api";
import {
  calculateOrderTotal,
  formatOrderDate,
  formatShippingAddress,
} from "@/lib/order-utils";
import type { Order } from "@/types/backend";

export const instant = false;

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;
  let order: Order | null = null;

  try {
    order = await getOrderHistory(id);
  } catch (error) {
    console.error(`Unable to load order ${id}:`, error);
  }

  if (!order) {
    return (
      <div className="space-y-4">
        <Alert variant="destructive">
          Order not found or currently unavailable.
        </Alert>
        <Link
          href="/u/orders-and-returns"
          className="inline-block text-sm font-medium text-primary hover:underline"
        >
          Back to order history
        </Link>
      </div>
    );
  }

  const total = calculateOrderTotal(order.items);
  const shippingText = formatShippingAddress(order.shipping_address);
  const razorpayKey =
    order.razorpay_key ??
    order.key ??
    process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ??
    "";

  return (
    <section className="mx-auto max-w-3xl space-y-section">
      <div className="flex flex-wrap items-center justify-between gap-layout">
        <div>
          <Link
            href="/u/orders-and-returns"
            className="text-sm font-medium text-primary hover:underline"
          >
            &larr; Back to orders
          </Link>
          <h1 className="mt-2 font-heading text-2xl font-semibold sm:text-3xl">
            Order <span className="font-mono text-xl">#{order.id}</span>
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge className="capitalize">{order.status || "pending"}</Badge>
          <Badge>{order.is_paid ? "Paid" : "Payment pending"}</Badge>
        </div>
      </div>

      {!order.is_paid && order.remote_order_id && (
        <Card>
          <CardContent className="space-y-layout p-card">
            <CardTitle className="text-lg">Complete payment</CardTitle>
            <p className="text-sm text-muted-foreground">
              This order has not been paid yet. Complete your Razorpay payment to
              confirm the order.
            </p>
            <PayOrderButton order={order} razorpayKey={razorpayKey} />
          </CardContent>
        </Card>
      )}

      <Card>
        <CardContent className="grid gap-layout p-card sm:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              Placed on
            </p>
            <p className="mt-1 font-medium">
              {formatOrderDate(order.created_at, true)}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              Last updated
            </p>
            <p className="mt-1 font-medium">
              {formatOrderDate(order.updated_at, true)}
            </p>
          </div>
          {order.remote_order_id && (
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                Razorpay Order ID
              </p>
              <p className="mt-1 font-mono text-sm">{order.remote_order_id}</p>
            </div>
          )}
          {order.remote_payment_id && (
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                Razorpay Payment ID
              </p>
              <p className="mt-1 font-mono text-sm">{order.remote_payment_id}</p>
            </div>
          )}
          <div className="sm:col-span-2">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              Shipping address
            </p>
            <p className="mt-1 text-sm">
              {shippingText || "No shipping address recorded."}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-layout p-card">
          <CardTitle className="text-lg">Items</CardTitle>
          {order.items.length > 0 ? (
            <ul className="divide-y divide-border text-sm">
              {order.items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-4 py-3"
                >
                  <div>
                    <p className="font-medium">{item.product_name}</p>
                    <p className="text-xs text-muted-foreground">
                      Size: {item.product_size} &middot; Qty: {item.quantity}{" "}
                      &middot; ₹{Number(item.unit_price).toFixed(2)} each
                    </p>
                  </div>
                  <p className="font-semibold">
                    ₹{(Number(item.unit_price) * Number(item.quantity)).toFixed(2)}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">
              No item details recorded.
            </p>
          )}
          <div className="flex items-center justify-between border-t border-border pt-4">
            <span className="font-medium">Total</span>
            <span className="text-xl font-bold">₹{total.toFixed(2)}</span>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
