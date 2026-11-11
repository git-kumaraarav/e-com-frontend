import Hero from "@/components/home/Hero";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import ProductHighlights from "@/components/home/ProductHighlights";
import CustomOrders from "@/components/home/CustomOrders";
import { listProducts } from "@/lib/api";
import type { Product } from "@/types/backend";
import InstaEmbed from "@/components/home/InstaEmbeds";
import { connection } from "next/server";

export const instant = false;

export default async function Home() {
  await connection();
  let products: Product[] = [];

  try {
    products = await listProducts();
  } catch (error) {
    console.error("Unable to load homepage products:", error);
  }

  return (
    <div className="space-y-12">
      <InstaEmbed />
      <Hero />
      <FeaturedProducts products={products} />
      <ProductHighlights products={products} />
      <CustomOrders />
    </div>
  );
}
