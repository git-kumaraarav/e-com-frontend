import { calculateOrderTotal } from "@/lib/order-utils";
import type { OrderLineItem } from "@/types/backend";

export function OrderLineItems({
  items,
  showUnitPrice = false,
  bordered = false,
}: {
  items: OrderLineItem[];
  showUnitPrice?: boolean;
  bordered?: boolean;
}) {
  if (!items.length) {
    return (
      <p className="text-sm text-muted-foreground">No item details recorded.</p>
    );
  }

  const total = calculateOrderTotal(items);

  return (
    <ul
      className={
        bordered
          ? "divide-y divide-border rounded-md border border-border px-4 text-sm"
          : "divide-y divide-border text-sm"
      }
    >
      {items.map((item) => (
        <li
          key={item.id}
          className="flex items-center justify-between gap-4 py-2.5"
        >
          <div>
            <p className="font-medium">{item.product_name}</p>
            <p className="text-xs text-muted-foreground">
              Size: {item.product_size} &middot; Qty: {item.quantity}
              {showUnitPrice
                ? ` · ₹${Number(item.unit_price).toFixed(2)} each`
                : ""}
            </p>
          </div>
          <p className="font-semibold">₹{Number(item.subtotal).toFixed(2)}</p>
        </li>
      ))}
      <li className="flex items-center justify-between py-3 font-bold">
        <span>Total</span>
        <span>₹{total.toFixed(2)}</span>
      </li>
    </ul>
  );
}
