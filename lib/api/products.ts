import "server-only";

import apiFetch, { resolveCursorUrl } from "@/components/utils/apiFetch";
import { normalizeProduct } from "@/lib/product";
import type { components } from "@/types/api.d";
import type { CursorPage, Product } from "@/types/backend";

type PaginatedProductList = components["schemas"]["PaginatedProductList"];
type ApiProduct = components["schemas"]["Product"];

function normalizeProductPage(page: PaginatedProductList): CursorPage<Product> {
  return {
    next: page.next ?? null,
    previous: page.previous ?? null,
    results: page.results.map(normalizeProduct),
  };
}

export async function listProductsPage(
  cursorUrl?: string,
): Promise<CursorPage<Product>> {
  const target = cursorUrl
    ? resolveCursorUrl(cursorUrl, "/api/products/")
    : "/api/products/";
  const response = await apiFetch<PaginatedProductList>(target, {
    auth: "none",
  });
  return normalizeProductPage(response);
}

export async function listProducts(): Promise<Product[]> {
  return (await listProductsPage()).results;
}

export async function getProduct(slug: string): Promise<Product> {
  const response = await apiFetch<ApiProduct>(
    `/api/products/${encodeURIComponent(slug)}/`,
    { auth: "none" },
  );
  return normalizeProduct(response);
}

export async function searchProductsPage(
  query: string,
  cursorUrl?: string,
): Promise<CursorPage<Product>> {
  const target = cursorUrl
    ? resolveCursorUrl(cursorUrl, "/api/search/")
    : `/api/search/?q=${encodeURIComponent(query)}`;
  const response = await apiFetch<PaginatedProductList>(target, {
    auth: "none",
  });
  return normalizeProductPage(response);
}

export async function listNewlyLaunchedPage(
  cursorUrl?: string,
): Promise<CursorPage<Product>> {
  const target = cursorUrl
    ? resolveCursorUrl(cursorUrl, "/api/newly-launched/")
    : "/api/newly-launched/";
  const response = await apiFetch<PaginatedProductList>(target, {
    auth: "none",
  });
  return normalizeProductPage(response);
}
