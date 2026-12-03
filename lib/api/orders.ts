import "server-only";

import apiFetch, { resolveCursorUrl } from "@/components/utils/apiFetch";
import { normalizeOrder } from "@/lib/order-utils";
import type { components } from "@/types/api.d";
import type { CursorPage, Order, OrderDetail } from "@/types/backend";

type PaginatedOrderDetailList = components["schemas"]["PaginatedOrderDetailList"];

export async function listOrderHistoryPage(
  cursorUrl?: string,
): Promise<CursorPage<Order>> {
  const target = cursorUrl
    ? resolveCursorUrl(cursorUrl, "/api/orders-history/")
    : "/api/orders-history/";
  const page = await apiFetch<PaginatedOrderDetailList>(target, {
    auth: "required",
  });
  return {
    next: page.next ?? null,
    previous: page.previous ?? null,
    results: page.results.map(normalizeOrder),
  };
}

export async function listOrderHistory(): Promise<Order[]> {
  return (await listOrderHistoryPage()).results;
}

export async function getOrderHistory(id: string): Promise<Order> {
  const response = await apiFetch<OrderDetail>(
    `/api/orders-history/${encodeURIComponent(id)}/`,
    { auth: "required" },
  );
  return normalizeOrder(response);
}
