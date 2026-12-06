import Link from "next/link";
import { connection } from "next/server";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { CursorPaginationControls } from "@/components/shared/ui/CursorPaginationControls";
import { listOrderHistoryPage } from "@/lib/api";
import {
  calculateOrderTotal,
  formatOrderDate,
  formatShippingAddress,
} from "@/lib/order-utils";
import type { CursorPage, Order } from "@/types/backend";

export const instant = false;

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ cursor?: string }>;
}) {
  await connection();
  const { cursor } = await searchParams;
  let page: CursorPage<Order> = {
    next: null,
    previous: null,
    results: [],
  };

  try {
    page = await listOrderHistoryPage(cursor);
  } catch (error) {
    console.error("Unable to load order history:", error);
    return (
      <Alert variant="destructive">
        Unable to load your order history right now.
      </Alert>
    );
  }

  if (!page.results.length) {
    return (
      <Alert>
        You have no orders yet.{" "}
        <Link href="/" className="font-medium text-primary hover:underline">
          Start shopping
        </Link>
      </Alert>
    );
  }

  return (
    <section className="space-y-layout">
      <div className="space-y-1">
        <h1 className="font-heading text-3xl font-semibold">
          Orders and returns
        </h1>
        <p className="text-sm text-muted-foreground">
          Review your past orders, payment status, and shipping details.
        </p>
      </div>

      <div className="space-y-4">
        {page.results.map((order) => {
          const total = calculateOrderTotal(order.items);
          const shippingText = formatShippingAddress(order.shipping_address);
          const itemSummary = order.items
            .map(
              (item) =>
                `${item.product_name} (${item.product_size}) × ${item.quantity}`,
            )
            .join(", ");

          return (
            <Link
              key={order.id}
              href={`/u/orders-and-returns/${order.id}`}
              className="block"
            >
              <Card className="transition-colors hover:bg-muted/40">
                <CardContent className="flex flex-col justify-between gap-layout p-card sm:flex-row sm:items-center">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <CardTitle className="font-mono text-base">
                        Order #{order.id}
                      </CardTitle>
                      <Badge className="capitalize">
                        {order.status || "pending"}
                      </Badge>
                      <Badge>
                        {order.is_paid ? "Paid" : "Payment pending"}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Placed on {formatOrderDate(order.created_at)}
                    </p>
                    {shippingText && (
                      <p className="text-sm text-muted-foreground">
                        Ship to: {shippingText}
                      </p>
                    )}
                    {itemSummary && (
                      <p className="text-sm text-muted-foreground">
                        Items: {itemSummary}
                      </p>
                    )}
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-xs text-muted-foreground">Total</p>
                    <p className="text-lg font-semibold">₹{total.toFixed(2)}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      <CursorPaginationControls
        pathname="/u/orders-and-returns"
        previous={page.previous}
        next={page.next}
      />
    </section>
  );
}
