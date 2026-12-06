import Link from "next/link";
import { connection } from "next/server";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faBoxOpen,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";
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

  return (
    <section className="space-y-layout">
      <header className="space-y-2">
        <h1 className="font-heading text-3xl font-semibold tracking-tight">
          Orders and returns
        </h1>
        <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
          Review your order items, payment status, and shipping address. Open an
          order for its full details and any available next steps.
        </p>
      </header>

      {page.results.length ? (
        <div className="space-y-4">
          {page.results.map((order) => {
            const total = calculateOrderTotal(order.items);
            const shippingText = formatShippingAddress(order.shipping_address);
            const itemCount = order.items.reduce(
              (sum, item) => sum + Number(item.quantity || 0),
              0,
            );
            const itemSummary = order.items
              .map(
                (item) =>
                  `${item.product_name} (${item.product_size}) × ${item.quantity}`,
              )
              .join(" · ");

            return (
              <Link
                key={order.id}
                href={`/u/orders-and-returns/${order.id}`}
                className="group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <Card className="transition-all group-hover:border-primary/35 group-hover:shadow-md">
                  <CardContent className="space-y-4 p-card">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="min-w-0 space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <CardTitle className="font-mono text-base">
                            Order #{order.id}
                          </CardTitle>
                          <Badge className="capitalize">
                            {order.status || "pending"}
                          </Badge>
                          <Badge
                            className={
                              order.is_paid
                                ? "border-emerald-600/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                                : "border-amber-600/25 bg-amber-500/10 text-amber-800 dark:text-amber-300"
                            }
                          >
                            {order.is_paid ? "Paid" : "Payment pending"}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Placed {formatOrderDate(order.created_at)}
                        </p>
                      </div>
                      <div className="shrink-0 sm:text-right">
                        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                          Order total
                        </p>
                        <p className="mt-1 text-lg font-semibold tabular-nums">
                          ₹{total.toFixed(2)}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-end sm:justify-between">
                      <div className="min-w-0 space-y-1.5">
                        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                          {itemCount} {itemCount === 1 ? "item" : "items"}
                        </p>
                        <p className="line-clamp-2 text-sm leading-5">
                          {itemSummary || "Item details are not available."}
                        </p>
                        {shippingText && (
                          <p className="flex items-start gap-1.5 text-xs leading-5 text-muted-foreground">
                            <FontAwesomeIcon
                              icon={faLocationDot}
                              className="mt-1 size-3 shrink-0"
                              aria-hidden="true"
                            />
                            <span className="line-clamp-1">
                              Delivering to {shippingText}
                            </span>
                          </p>
                        )}
                      </div>
                      <span className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-semibold text-primary">
                        View order
                        <FontAwesomeIcon
                          icon={faArrowRight}
                          className="size-3.5 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      ) : (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center gap-4 p-8 text-center sm:p-10">
            <span className="flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <FontAwesomeIcon
                icon={faBoxOpen}
                className="size-6"
                aria-hidden="true"
              />
            </span>
            <div className="space-y-1.5">
              <CardTitle className="text-xl">No orders yet</CardTitle>
              <p className="max-w-md text-sm leading-6 text-muted-foreground">
                Once you place an order, its items, payment status, and shipping
                details will appear here.
              </p>
            </div>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Start shopping
              <FontAwesomeIcon
                icon={faArrowRight}
                className="size-3.5"
                aria-hidden="true"
              />
            </Link>
          </CardContent>
        </Card>
      )}

      <CursorPaginationControls
        pathname="/u/orders-and-returns"
        previous={page.previous}
        next={page.next}
      />
    </section>
  );
}
