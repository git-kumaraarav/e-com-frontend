import "server-only";

import apiFetch, {
  resolveCursorUrl,
  unwrap,
  unwrapPage,
} from "@/components/utils/apiFetch";
import { normalizeOrder } from "@/lib/order-utils";
import type {
  BackendResponseFormat,
  CursorPage,
  CursorPageResponse,
  Order,
} from "@/types/backend";

export async function listOrderHistoryPage(
  cursorUrl?: string,
): Promise<CursorPage<Order>> {
  const target = cursorUrl
    ? resolveCursorUrl(cursorUrl, "/api/orders-history/")
    : "/api/orders-history/";
  const response = await apiFetch<CursorPageResponse<Order>>(target, {
    auth: "required",
  });
  const page = unwrapPage(response);
  return {
    next: page.next,
    previous: page.previous,
    results: page.results.map(normalizeOrder),
  };
}

export async function listOrderHistory(): Promise<Order[]> {
  return (await listOrderHistoryPage()).results;
}

export async function getOrderHistory(id: string): Promise<Order> {
  const response = await apiFetch<Order | BackendResponseFormat<Order>>(
    `/api/orders-history/${encodeURIComponent(id)}/`,
    { auth: "required" },
  );
  return normalizeOrder(unwrap(response));
}
