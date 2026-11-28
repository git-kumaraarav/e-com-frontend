import "server-only";

import apiFetch, {
  resolveCursorUrl,
  unwrap,
  unwrapPage,
} from "@/components/utils/apiFetch";
import { collectAllCursorPages } from "@/lib/pagination";
import type {
  BackendResponseFormat,
  CursorPage,
  CursorPageResponse,
  WishlistItem,
} from "@/types/backend";

export async function listWishlistItemsPage(
  cursorUrl?: string,
): Promise<CursorPage<WishlistItem>> {
  const target = cursorUrl
    ? resolveCursorUrl(cursorUrl, "/api/u/wish-list/")
    : "/api/u/wish-list/";
  const response = await apiFetch<CursorPageResponse<WishlistItem>>(target, {
    auth: "required",
  });
  return unwrapPage(response);
}

export async function listWishlistItems(): Promise<WishlistItem[]> {
  const firstPage = await listWishlistItemsPage();
  return collectAllCursorPages(firstPage, listWishlistItemsPage);
}

export const getWishlistItem = async (
  id: string | number,
): Promise<WishlistItem> =>
  unwrap(
    await apiFetch<WishlistItem | BackendResponseFormat<WishlistItem>>(
      `/api/u/wish-list/${id}/`,
      { auth: "required" },
    ),
  );

export const addWishlistItem = async (product: number): Promise<WishlistItem> =>
  unwrap(
    await apiFetch<WishlistItem | BackendResponseFormat<WishlistItem>>(
      "/api/u/wish-list/",
      {
        method: "POST",
        body: JSON.stringify({ product }),
        auth: "required",
      },
    ),
  );

export const updateWishlistItem = async (
  id: string | number,
  product: number,
): Promise<WishlistItem> =>
  unwrap(
    await apiFetch<WishlistItem | BackendResponseFormat<WishlistItem>>(
      `/api/u/wish-list/${id}/`,
      {
        method: "PATCH",
        body: JSON.stringify({ product }),
        auth: "required",
      },
    ),
  );

export const removeWishlistItem = (id: string | number) =>
  apiFetch<void>(`/api/u/wish-list/${id}/`, {
    method: "DELETE",
    auth: "required",
  });
