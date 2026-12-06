import { connection } from "next/server";
import Hero from "@/components/home/Hero";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import ProductHighlights from "@/components/home/ProductHighlights";
import CustomOrders from "@/components/home/CustomOrders";
import InstaEmbed from "@/components/home/InstaEmbeds";
import { TopPatternBackdrop } from "@/components/home/TopPatternBackdrop";
import { listNewlyLaunchedPage, listProducts } from "@/lib/api";
import type { Product } from "@/types/backend";

export const instant = false;

export default async function Home() {
  await connection();
  let products: Product[] = [];
  let newlyLaunched: Product[] = [];

  try {
    const [productsResult, newlyLaunchedResult] = await Promise.allSettled([
      listProducts(),
      listNewlyLaunchedPage(),
    ]);

    if (productsResult.status === "fulfilled") {
      products = productsResult.value;
    } else {
      console.error("Unable to load homepage products:", productsResult.reason);
    }

    if (newlyLaunchedResult.status === "fulfilled") {
      newlyLaunched = newlyLaunchedResult.value.results;
    } else {
      console.error(
        "Unable to load newly launched products:",
        newlyLaunchedResult.reason,
      );
    }
  } catch (error) {
    console.error("Unable to load homepage data:", error);
  }

  return (
    <>
      <TopPatternBackdrop />
      <div className="flex flex-col gap-section">
        <Hero />
        <FeaturedProducts products={products} />
        <InstaEmbed trendingProducts={products} />
        <ProductHighlights newlyLaunched={newlyLaunched} />
        <CustomOrders />
      </div>
    </>
  );
}