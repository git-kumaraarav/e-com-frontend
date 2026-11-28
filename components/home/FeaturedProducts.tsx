import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faFire } from "@fortawesome/free-solid-svg-icons";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Product } from "@/types/backend";
import { ProductListing } from "@/components/product/ProductListing";
import { RevealSection } from "@/components/home/ui/MotionPrimitives";

export default function FeaturedProducts({ products }: { products: Product[] }) {
  return (
    <RevealSection>
      <section className="w-full space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge className="gap-1.5 bg-[color-mix(in_oklab,var(--primary)_10%,transparent)]">
              <FontAwesomeIcon icon={faFire} className="size-3" aria-hidden="true" />
              Shop now
            </Badge>
            <h2 className="mt-2 font-heading text-2xl font-semibold sm:text-3xl">
              Popular products
            </h2>
            <p className="mt-1 text-muted-foreground">
              A few customer favorites to get you started.
            </p>
          </div>
          <Link
            href="/all"
            className="group inline-flex h-10 items-center justify-center gap-2 rounded-full border border-input bg-card px-4 text-sm font-medium shadow-sm transition-colors hover:border-primary/50 hover:bg-muted"
          >
            View all
            <FontAwesomeIcon
              icon={faArrowRight}
              className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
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
    </RevealSection>
  );
}
