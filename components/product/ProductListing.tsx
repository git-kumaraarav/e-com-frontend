import { Product } from "@/types/backend";
import Link from "next/link";
import { ProductCardDetails } from "@/components/product/ProductCardDetails";

export const ProductListing = async ({
  products,
}: {
  products: Product[];
}) => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <div key={product.id} className="border p-4 rounded">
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
};
