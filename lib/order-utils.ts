import type { Order, OrderLineItem } from "@/types/backend";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Normalizes order payloads at the API boundary so `items` is always an array
 * even when `/api/u/checkout/` omits line items or nests the order object.
 */
export function normalizeOrder(raw: unknown): Order {
  const source =
    isRecord(raw) && isRecord(raw.order) ? raw.order : isRecord(raw) ? raw : {};

  const items = Array.isArray(source.items)
    ? (source.items as OrderLineItem[])
    : [];

  return {
    id: String(source.id ?? source.order_id ?? ""),
    remote_order_id:
      typeof source.remote_order_id === "string"
        ? source.remote_order_id
        : null,
    remote_payment_id:
      typeof source.remote_payment_id === "string"
        ? source.remote_payment_id
        : null,
    remote_payment_signature:
      typeof source.remote_payment_signature === "string"
        ? source.remote_payment_signature
        : null,
    user:
      typeof source.user === "string" || typeof source.user === "number"
        ? source.user
        : undefined,
    status: String(source.status ?? "pending"),
    is_paid: Boolean(source.is_paid),
    shipping_address:
      typeof source.shipping_address === "string" ||
      isRecord(source.shipping_address)
        ? (source.shipping_address as Order["shipping_address"])
        : "",
    items,
    amount:
      typeof source.amount === "string" || typeof source.amount === "number"
        ? source.amount
        : undefined,
    total:
      typeof source.total === "string" || typeof source.total === "number"
        ? source.total
        : undefined,
    created_at: String(source.created_at ?? ""),
    updated_at: String(source.updated_at ?? ""),
    razorpay_key:
      typeof source.razorpay_key === "string"
        ? source.razorpay_key
        : typeof raw === "object" &&
            raw !== null &&
            "razorpay_key" in raw &&
            typeof (raw as Record<string, unknown>).razorpay_key === "string"
          ? ((raw as Record<string, unknown>).razorpay_key as string)
          : undefined,
    key:
      typeof source.key === "string"
        ? source.key
        : typeof raw === "object" &&
            raw !== null &&
            "key" in raw &&
            typeof (raw as Record<string, unknown>).key === "string"
          ? ((raw as Record<string, unknown>).key as string)
          : undefined,
  };
}

export function calculateOrderTotal(items: OrderLineItem[] = []): number {
  return items.reduce((sum, item) => {
    const subtotal = Number(item.subtotal);
    if (Number.isFinite(subtotal)) return sum + subtotal;
    return sum + Number(item.unit_price ?? 0) * Number(item.quantity ?? 0);
  }, 0);
}

export function calculateOrderTotalPaise(items: OrderLineItem[] = []): number {
  return Math.round(calculateOrderTotal(items) * 100);
}

export function formatShippingAddress(
  address: Order["shipping_address"] | null | undefined,
): string {
  if (!address) return "";
  if (typeof address === "string") return address;

  const parts = [
    address.name,
    address.street,
    [address.city, address.state, address.postal_code]
      .filter(Boolean)
      .join(", "),
    address.country,
  ].filter(Boolean);

  return parts.join(" · ");
}

export function formatOrderDate(iso: string, includeTime = false): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;

  if (includeTime) {
    return date.toLocaleString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return date.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
