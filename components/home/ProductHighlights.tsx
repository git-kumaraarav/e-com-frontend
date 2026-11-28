import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChartLine, faStar } from "@fortawesome/free-solid-svg-icons";
import { Badge } from "@/components/ui/badge";
import { ProductListing } from "@/components/product/ProductListing";
import { RevealSection } from "@/components/home/ui/MotionPrimitives";
import type { Product } from "@/types/backend";

type ProductHighlightsProps = {
  products: Product[];
  newlyLaunched?: Product[];
};

function getTrendingProducts(products: Product[]) {
  return [...products]
    .sort((a, b) => {
      const aScore = (a.rating?.rate ?? 0) * (a.rating?.count ?? 0);
      const bScore = (b.rating?.rate ?? 0) * (b.rating?.count ?? 0);
      return bScore - aScore;
    })
    .slice(0, 4);
}

export default function ProductHighlights({
  products,
  newlyLaunched = [],
}: ProductHighlightsProps) {
  const trendingProducts = getTrendingProducts(products);
  const newProducts = newlyLaunched.slice(0, 4);

  if (products.length === 0 && newProducts.length === 0) {
    return null;
  }

  return (
    <>
      {trendingProducts.length > 0 && (
        <RevealSection>
          <section className="w-full space-y-6 rounded-3xl border border-border bg-card p-5 shadow-md sm:p-7">
            <div>
              <Badge className="gap-1.5 bg-[color-mix(in_oklab,var(--primary)_10%,transparent)]">
                <FontAwesomeIcon
                  icon={faChartLine}
                  className="size-3"
                  aria-hidden="true"
                />
                Trending now
              </Badge>
              <h2 className="mt-2 font-heading text-2xl font-semibold sm:text-3xl">
                What everyone is loving
              </h2>
              <p className="mt-1 text-muted-foreground">
                Discover the products shoppers are reaching for right now.
              </p>
            </div>
            <ProductListing products={trendingProducts} />
          </section>
        </RevealSection>
      )}

      {newProducts.length > 0 && (
        <RevealSection delay={0.05}>
          <section className="w-full space-y-6">
            <div>
              <Badge className="gap-1.5 bg-[color-mix(in_oklab,var(--accent-warm,var(--secondary))_22%,transparent)]">
                <FontAwesomeIcon
                  icon={faStar}
                  className="size-3"
                  aria-hidden="true"
                />
                Just in
              </Badge>
              <h2 className="mt-2 font-heading text-2xl font-semibold sm:text-3xl">
                Newly launched products
              </h2>
              <p className="mt-1 text-muted-foreground">
                Be the first to explore the latest additions to our collection.
              </p>
            </div>
            <ProductListing products={newProducts} />
          </section>
        </RevealSection>
      )}
    </>
  );
}
