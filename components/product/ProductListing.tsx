import type { Product } from "@/types/backend";
import Link from "next/link";
import { ProductCardDetails } from "@/components/product/ProductCardDetails";
import {
  StaggerGrid,
  StaggerItem,
} from "@/components/home/ui/MotionPrimitives";

export function ProductListing({
  products,
  animate = true,
}: {
  products: Product[];
  animate?: boolean;
}) {
  const gridClass =
    "grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4";

  if (!animate) {
    return (
      <div className={gridClass}>
        {products.map((product) => (
          <div
            key={product.id}
            className="group rounded-2xl border border-border/80 bg-card p-3.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
          >
            <Link
              href={`/${product.category}/${product.slug}`}
              className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ProductCardDetails product={product} />
            </Link>
          </div>
        ))}
      </div>
    );
  }

  return (
    <StaggerGrid className={gridClass}>
      {products.map((product) => (
        <StaggerItem key={product.id}>
          <div className="group h-full rounded-2xl border border-border/80 bg-card p-3.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md">
            <Link
              href={`/${product.category}/${product.slug}`}
              className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ProductCardDetails product={product} />
            </Link>
          </div>
        </StaggerItem>
      ))}
    </StaggerGrid>
  );
}
