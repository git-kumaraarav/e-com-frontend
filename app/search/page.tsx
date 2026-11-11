import { ProductListing } from "@/components/product/ProductListing";
import { listProducts } from "@/lib/api";
import { Alert } from "@/components/ui/alert";
import { connection } from "next/server";

export const instant = false;

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  await connection();
  const { q = "" } = await searchParams;
  const products = await listProducts();
  const matches = products.filter((product) =>
    `${product.title} ${product.description} ${product.category}`
      .toLowerCase()
      .includes(q.toLowerCase()),
  );
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Search results for “{q}”</h1>
      {matches.length ? (
        <ProductListing products={matches} />
      ) : (
        <Alert>No products matched your search.</Alert>
      )}
    </section>
  );
}
