import type { Product } from "@/types/backend";
import Image from "next/image";

export function ProductCardDetails({ product }: { product: Product }) {
  return (
    <>
      <Image
        src={product.image}
        alt={product.title}
        width={480}
        height={320}
        className="mb-2 h-48 w-full object-cover"
      />
      <h2 className="text-lg font-semibold">{product.title}</h2>
      <p className="text-gray-600">
        <span className="px-2 text-lg font-bold">₹</span>
        {product.price.toFixed(2)}
      </p>
    </>
  );
}
