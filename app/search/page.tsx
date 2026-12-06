import { connection } from "next/server";
import { Alert } from "@/components/ui/alert";
import { ProductListing } from "@/components/product/ProductListing";
import { CursorPaginationControls } from "@/components/shared/ui/CursorPaginationControls";
import { searchProductsPage } from "@/lib/api";
import type { CursorPage, Product } from "@/types/backend";

export const instant = false;

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; cursor?: string }>;
}) {
  await connection();
  const { q = "", cursor } = await searchParams;
  const query = q.trim();

  if (!query && !cursor) {
    return (
      <section className="space-y-layout">
        <h1 className="text-3xl font-bold">Search products</h1>
        <Alert>Enter a keyword in the search bar to find products.</Alert>
      </section>
    );
  }

  let page: CursorPage<Product> = { next: null, previous: null, results: [] };
  let loadError = false;

  try {
    page = await searchProductsPage(query, cursor);
  } catch (error) {
    loadError = true;
    console.error("Search request failed:", error);
  }

  return (
    <section className="space-y-layout">
      <h1 className="text-3xl font-bold">
        Search results for &ldquo;{query}&rdquo;
      </h1>
      {loadError ? (
        <Alert variant="destructive">
          Unable to load search results right now.
        </Alert>
      ) : page.results.length ? (
        <>
          <ProductListing products={page.results} />
          <CursorPaginationControls
            pathname="/search"
            previous={page.previous}
            next={page.next}
            extraParams={{ q: query }}
          />
        </>
      ) : (
        <Alert>No products matched your search.</Alert>
      )}
    </section>
  );
}
