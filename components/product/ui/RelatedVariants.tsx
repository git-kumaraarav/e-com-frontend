import Image from "next/image";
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
        {variants.map((variant) => {
          if (!variant.slug) return null;
          return (
            <Link
              key={variant.id}
              href={`/${category}/${variant.slug}`}
              className="inline-flex min-h-9 items-center gap-2 rounded-md border border-input bg-background px-2.5 py-1.5 text-sm font-medium transition-colors hover:bg-muted"
            >
              {variant.image && (
                <Image
                  src={variant.image}
                  alt={variant.name}
                  width={50}
                  height={50}
                  className="size-20 rounded object-cover"
                />
              )}
              <span>{variant.name}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
