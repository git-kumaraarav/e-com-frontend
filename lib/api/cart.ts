import "server-only";

import apiFetch, {
  resolveCursorUrl,
  unwrap,
} from "@/components/utils/apiFetch";
import { collectAllCursorPages } from "@/lib/pagination";
import type {
  BackendResponseFormat,
  CartItem,
  CartItemDetails,
  CartObjectPayload,
  CursorPage,
} from "@/types/backend";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isCartItemDetails(value: unknown): value is CartItemDetails {
  return (
    isRecord(value) &&
    "id" in value &&
    ("product_id" in value || "unit_price" in value || "size" in value)
  );
}

/**
 * Normalizes any cart or cart-item payload shape into flat CartItem entries.
 * Supports:
 * - `{ id, item_details: CartItemDetails }`
 * - `{ id, item_details: CartItemDetails[] }` (cart object with detail array)
 * - `{ id, items: [...] }` (cart object with nested items)
 * - `CartItemDetails` directly
 */
export function normalizeCartRecords(
  payload: unknown,
  fallbackCartId = 0,
): CartItem[] {
  if (Array.isArray(payload)) {
    return payload.flatMap((entry) =>
      normalizeCartRecords(entry, fallbackCartId),
    );
  }

  if (!isRecord(payload)) return [];

  const recordId =
    typeof payload.id === "number" ? payload.id : fallbackCartId;

  if ("item_details" in payload && payload.item_details !== undefined) {
    const details = payload.item_details;
    if (Array.isArray(details)) {
      return details
        .filter(isCartItemDetails)
        .map((entry) => ({ id: recordId, item_details: entry }));
    }
    if (isCartItemDetails(details)) {
      return [{ id: recordId, item_details: details }];
    }
  }

  if ("items" in payload && Array.isArray(payload.items)) {
    return payload.items.flatMap((entry) =>
      normalizeCartRecords(entry, recordId),
    );
  }

  if (isCartItemDetails(payload)) {
    return [{ id: recordId || payload.id, item_details: payload }];
  }

  return [];
}

export type CartMutationResult = {
  items: CartItem[];
  isFullCart: boolean;
};

function toMutationResult(raw: unknown): CartMutationResult {
  const isFullCart =
    Array.isArray(raw) ||
    (isRecord(raw) &&
      (Array.isArray(raw.item_details) ||
        Array.isArray(raw.items) ||
        Array.isArray(raw.results)));

  const items =
    isRecord(raw) && Array.isArray(raw.results)
      ? normalizeCartRecords(raw.results)
      : normalizeCartRecords(raw);

  return { items, isFullCart };
}

export async function listCartItemsPage(
  cursorUrl?: string,
): Promise<CursorPage<CartItem>> {
  const target = cursorUrl
    ? resolveCursorUrl(cursorUrl, "/api/u/cart-items/")
    : "/api/u/cart-items/";
  const response = await apiFetch<unknown>(target, {
    auth: "required",
  });
  const data = unwrap<unknown>(response);

  if (isRecord(data) && Array.isArray(data.results)) {
    return {
      next: typeof data.next === "string" ? data.next : null,
      previous: typeof data.previous === "string" ? data.previous : null,
      results: normalizeCartRecords(data.results),
    };
  }

  return {
    next: null,
    previous: null,
    results: normalizeCartRecords(data),
  };
}

export async function listCartItems(): Promise<CartItem[]> {
  const firstPage = await listCartItemsPage();
  return collectAllCursorPages(firstPage, listCartItemsPage);
}

/**
 * Adds or updates a SizeVariant in the authenticated user's cart.
 * Passing `quantity = 0` removes that SizeVariant from the cart.
 */
export async function upsertCartItem(
  sizeVariantId: number,
  quantity = 1,
): Promise<CartMutationResult> {
  const response = await apiFetch<
    | CartItem
    | CartObjectPayload
    | BackendResponseFormat<CartItem | CartObjectPayload>
  >("/api/u/cart-items/", {
    method: "POST",
    body: JSON.stringify({ add_item: sizeVariantId, quantity }),
    auth: "required",
  });
  return toMutationResult(unwrap(response));
}

export async function setCartItemQuantity(
  cartId: string | number,
  sizeVariantId: number,
  quantity: number,
): Promise<CartMutationResult> {
  const response = await apiFetch<
    | CartItem
    | CartObjectPayload
    | BackendResponseFormat<CartItem | CartObjectPayload>
  >(`/api/u/cart-items/${cartId}/`, {
    method: "PATCH",
    body: JSON.stringify({ add_item: sizeVariantId, quantity }),
    auth: "required",
  });
  return toMutationResult(unwrap(response));
}

/**
 * Deletes the authenticated user's cart object.
 * Use `upsertCartItem(sizeVariantId, 0)` to remove a single variant.
 */
export const deleteCart = (cartId: string | number) =>
  apiFetch<void>(`/api/u/cart-items/${cartId}/`, {
    method: "DELETE",
    auth: "required",
  });
