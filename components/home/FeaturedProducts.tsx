import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faFire } from "@fortawesome/free-solid-svg-icons";
import { Alert } from "@/components/ui/alert";
import { BlurFade } from "@/components/ui/blur-fade";
import { Product } from "@/types/backend";
import { ProductListing } from "@/components/product/ProductListing";

export default function FeaturedProducts({ products }: { products: Product[] }) {
  return (
    <BlurFade inView>
      <section className="w-full space-y-layout">
        <div className="flex flex-wrap items-end justify-between gap-layout">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-xs">
              <FontAwesomeIcon icon={faFire} className="size-3" aria-hidden="true" />
              Shop now
            </span>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              Popular products
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              A few customer favorites to get you started.
            </p>
          </div>
          <Link
            href="/all"
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground shadow-xs transition-colors hover:bg-accent"
          >
            <span>View all</span>
            <FontAwesomeIcon icon={faArrowRight} className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
        {products.length > 0 ? (
          <ProductListing products={products.slice(0, 4)} />
        ) : (
          <Alert variant="destructive">
            Featured products are temporarily unavailable. Please try again later.
          </Alert>
        )}
      </section>
    </BlurFade>
  );
}
