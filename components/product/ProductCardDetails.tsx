import type { Product } from "@/types/backend";
import Image from "next/image";

export function ProductCardDetails({ product }: { product: Product }) {
  return (
    <div className="space-y-3">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-muted/70">
        <Image
          src={product.image}
          alt={product.title}
          width={480}
          height={360}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.category && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-background/90 px-2.5 py-0.5 text-[11px] font-medium capitalize text-foreground shadow-sm backdrop-blur-sm">
            {product.category}
          </span>
        )}
      </div>

      <div className="space-y-1">
        <h2 className="line-clamp-1 text-base font-semibold text-foreground transition-colors group-hover:text-primary">
          {product.title}
        </h2>
        <p className="text-sm font-bold text-primary">
          ₹{product.price.toFixed(2)}
        </p>
      </div>
    </div>
  );
}
