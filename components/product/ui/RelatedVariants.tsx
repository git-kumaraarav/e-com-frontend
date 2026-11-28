import Link from "next/link";
import type { ProductVariant } from "@/types/backend";

export function RelatedVariants({
  variants = [],
  category = "products",
}: {
  variants?: ProductVariant[];
  category?: string;
}) {
  if (!variants.length) return null;

  return (
    <section className="space-y-2 border-t pt-5">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        Related options
      </h2>
      <div className="flex flex-wrap gap-2">
        {variants.map((variant) => (
          <Link
            key={variant.id}
            href={`/${category}/${variant.slug}`}
            className="inline-flex h-8 items-center rounded-md border border-input bg-background px-3 text-sm font-medium transition-colors hover:bg-muted"
          >
            {variant.name}
          </Link>
        ))}
      </div>
    </section>
  );
}
