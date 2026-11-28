import type { Product } from "@/types/backend";
import Link from "next/link";
import { ProductCardDetails } from "@/components/product/ProductCardDetails";

export function ProductListing({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <div key={product.id} className="rounded border p-4">
          <Link
            href={`/${product.category}/${product.slug}`}
            className="text-blue-500 hover:underline"
          >
            <ProductCardDetails product={product} />
          </Link>
        </div>
      ))}
    </div>
  );
}
