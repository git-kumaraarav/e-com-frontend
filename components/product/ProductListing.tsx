import type { Product } from "@/types/backend";
import { ProductCard } from "@/components/product/ProductCardDetails";

export function ProductListing({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-1 gap-layout sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
