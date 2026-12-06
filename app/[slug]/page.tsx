import { Suspense } from "react";
import { connection } from "next/server";
import { Badge } from "@/components/ui/badge";
import { Alert } from "@/components/ui/alert";
import { ProductListing } from "@/components/product/ProductListing";
import { CursorPaginationControls } from "@/components/shared/ui/CursorPaginationControls";
import { listNewlyLaunchedPage, listProductsPage } from "@/lib/api";
import type { CursorPage, Product } from "@/types/backend";

type ListingPageProps = {
  params: Promise<{
    slug: string;
  }>;
  searchParams: Promise<{
    cursor?: string;
  }>;
};

export const instant = false;

const ListingPage = async ({ params, searchParams }: ListingPageProps) => {
  await connection();
  const { slug } = await params;
  const { cursor } = await searchParams;
  const isNewlyLaunched = slug === "newly-launched";
  let page: CursorPage<Product> = { next: null, previous: null, results: [] };
  let loadError = false;

  try {
    page = isNewlyLaunched
      ? await listNewlyLaunchedPage(cursor)
      : await listProductsPage(cursor);
  } catch (error) {
    loadError = true;
    console.error("Unable to load products:", error);
  }

  const heading = isNewlyLaunched
    ? "Newly launched"
    : slug === "all"
      ? "Products"
      : decodeURIComponent(slug);

  return (
    <div className="w-full space-y-layout">
      <div className="space-y-2">
        <Badge>{isNewlyLaunched ? "Just in" : "Collection"}</Badge>
        <h1 className="font-heading text-3xl font-semibold capitalize">
          {heading}
        </h1>
      </div>

      {loadError ? (
        <Alert variant="destructive">Unable to load products right now.</Alert>
      ) : (
        <Suspense
          fallback={
            <span
              className="size-6 animate-spin rounded-full border-2 border-primary border-t-transparent"
              aria-label="Loading products"
            />
          }
        >
          <ProductListing products={page.results} />
          <CursorPaginationControls
            pathname={`/${slug}`}
            previous={page.previous}
            next={page.next}
          />
        </Suspense>
      )}
    </div>
  );
};

export default ListingPage;
