import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faWandMagicSparkles,
} from "@fortawesome/free-solid-svg-icons";
import { BlurFade } from "@/components/ui/blur-fade";
import { ProductListing } from "@/components/product/ProductListing";
import type { Product } from "@/types/backend";

type ProductHighlightsProps = {
  newlyLaunched?: Product[];
};

export default function ProductHighlights({
  newlyLaunched = [],
}: ProductHighlightsProps) {
  const newProducts = newlyLaunched.slice(0, 4);

  if (newProducts.length === 0) {
    return null;
  }

  return (
    <BlurFade inView>
      <section className="w-full space-y-layout">
        <div className="flex flex-wrap items-end justify-between gap-layout">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white shadow-xs">
              <FontAwesomeIcon
                icon={faWandMagicSparkles}
                className="size-3"
                aria-hidden="true"
              />
              Just in
            </span>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              Newly launched products
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Be the first to explore the latest additions to our collection.
            </p>
          </div>
          <Link
            href="/newly-launched"
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground shadow-xs transition-colors hover:bg-accent"
          >
            <span>View all</span>
            <FontAwesomeIcon icon={faArrowRight} className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
        <ProductListing products={newProducts} />
      </section>
    </BlurFade>
  );
}
