import "server-only";

import apiFetch, { resolveCursorUrl } from "@/components/utils/apiFetch";
import { collectAllCursorPages } from "@/lib/pagination";
import type { components } from "@/types/api.d";
import type { CursorPage, WishlistItem } from "@/types/backend";

type PaginatedWishListList = components["schemas"]["PaginatedWishListList"];

export async function listWishlistItemsPage(
  cursorUrl?: string,
): Promise<CursorPage<WishlistItem>> {
  const target = cursorUrl
    ? resolveCursorUrl(cursorUrl, "/api/u/wish-list/")
    : "/api/u/wish-list/";
  const page = await apiFetch<PaginatedWishListList>(target, {
    auth: "required",
  });
  return {
    next: page.next ?? null,
    previous: page.previous ?? null,
    results: page.results,
  };
}

export async function listWishlistItems(): Promise<WishlistItem[]> {
  const firstPage = await listWishlistItemsPage();
  return collectAllCursorPages(firstPage, listWishlistItemsPage);
}

export const addWishlistItem = (product: number): Promise<WishlistItem> =>
  apiFetch<WishlistItem>("/api/u/wish-list/", {
    method: "POST",
    body: JSON.stringify({ product }),
    auth: "required",
  });

export const removeWishlistItem = (id: string | number) =>
  apiFetch<void>(`/api/u/wish-list/${id}/`, {
    method: "DELETE",
    auth: "required",
  });
