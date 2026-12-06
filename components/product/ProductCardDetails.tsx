import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/backend";

export function ProductCardDetails({ product }: { product: Product }) {
  const formattedCategory = product.category?.replace(/-/g, " ").trim();

  return (
    <div className="flex flex-1 flex-col">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-muted/60">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 ease-out group-hover/card:scale-105 motion-reduce:transition-none"
        />
        {formattedCategory && (
          <span className="pointer-events-none absolute top-2.5 left-2.5 rounded-full border border-border/60 bg-background/85 px-2.5 py-0.5 text-[11px] font-medium capitalize text-foreground shadow-xs backdrop-blur-sm">
            {formattedCategory}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-layout pt-layout">
        <h3 className="line-clamp-2 font-heading text-base font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover/card:text-primary">
          {product.title}
        </h3>

        <div className="mt-auto flex items-baseline justify-between gap-2 pt-1">
          <p className="font-heading text-lg font-bold tabular-nums text-foreground">
            ₹{product.price.toFixed(2)}
          </p>
          <span
            aria-hidden="true"
            className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-all duration-200 group-hover/card:translate-x-0.5 group-hover/card:text-primary"
          >
            <span>View</span>
            <FontAwesomeIcon icon={faArrowRight} className="size-2.5" />
          </span>
        </div>
      </div>
    </div>
  );
}

interface ProductCardProps {
  product: Product;
  footer?: ReactNode;
  className?: string;
}

/**
 * Consistent storefront product card supporting either a single-destination card link
 * or a split card with interactive footer controls (e.g. wishlist actions).
 */
export function ProductCard({ product, footer, className }: ProductCardProps) {
  const href = `/${product.category}/${product.slug}`;
  const cardSurfaceClass = cn(
    "group/card flex h-full flex-col rounded-2xl border border-border/80 bg-card p-card shadow-xs ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md dark:ring-white/5",
    className,
  );

  if (footer) {
    return (
      <article className={cardSurfaceClass}>
        <Link
          href={href}
          className="flex flex-1 flex-col rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ProductCardDetails product={product} />
        </Link>
        <footer className="mt-layout border-t border-border/60 pt-layout">
          {footer}
        </footer>
      </article>
    );
  }

  return (
    <Link
      href={href}
      className="block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <article className={cardSurfaceClass}>
        <ProductCardDetails product={product} />
      </article>
    </Link>
  );
}
