import type { CursorPage } from "@/types/backend";

/**
 * Traverses cursor-paginated pages using the backend's returned `next` URLs
 * up to `maxPages` to bound memory and latency.
 */
export async function collectAllCursorPages<T>(
  firstPage: CursorPage<T>,
  fetchNextPage: (nextUrl: string) => Promise<CursorPage<T>>,
  maxPages = 10,
): Promise<T[]> {
  const items = [...firstPage.results];
  let nextUrl = firstPage.next;
  let pagesLoaded = 1;

  while (nextUrl && pagesLoaded < maxPages) {
    const page = await fetchNextPage(nextUrl);
    items.push(...page.results);
    nextUrl = page.next;
    pagesLoaded += 1;
  }

  return items;
}

export function buildCursorPageHref(
  pathname: string,
  cursorUrl: string | null,
  extraParams?: Record<string, string | undefined>,
): string | null {
  if (!cursorUrl) return null;

  const params = new URLSearchParams();
  if (extraParams) {
    for (const [key, value] of Object.entries(extraParams)) {
      if (value) params.set(key, value);
    }
  }
  params.set("cursor", cursorUrl);
  return `${pathname}?${params.toString()}`;
}
