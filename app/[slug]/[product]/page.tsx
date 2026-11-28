import { Suspense } from "react";
import Image from "next/image";
import { connection } from "next/server";
import type { Product } from "@/types/backend";
import { Badge } from "@/components/ui/badge";
import { getProduct, listSizeVariants } from "@/lib/api";
import { attachSizeVariantIds } from "@/lib/product";
import { ProductDetailPurchase } from "@/components/product/ui/ProductDetailPurchase";
import { RelatedVariants } from "@/components/product/ui/RelatedVariants";

type ProductDetailsPageProps = {
  params: Promise<{
    slug: string;
    product: string;
  }>;
};

export const instant = false;

function ProductDetails({ params }: ProductDetailsPageProps) {
  return (
    <Suspense fallback={<ProductDetailsFallback />}>
      <ProductDetailsContent params={params} />
    </Suspense>
  );
}

async function ProductDetailsContent({ params }: ProductDetailsPageProps) {
  await connection();
  const { product: productSlug } = await params;
  let productDetails: Product | null = null;

  try {
    productDetails = await getProduct(productSlug);
    const missingVariantId = (productDetails.size_variants ?? []).some(
      (variant) => variant.id === undefined,
    );
    if (missingVariantId) {
      try {
        const sizeVariants = await listSizeVariants();
        productDetails = attachSizeVariantIds(productDetails, sizeVariants);
      } catch (variantError) {
        console.error("Unable to resolve size variant IDs:", variantError);
      }
    }
  } catch (error) {
    console.error("Unable to load product details:", error);
  }

  if (!productDetails) return <p>Product unavailable.</p>;

  return (
    <article className="flex w-full max-w-6xl flex-col overflow-hidden rounded-xl border bg-card shadow-md md:flex-row">
      <figure className="min-h-80 bg-muted p-8 md:min-h-112 md:w-1/2">
        <Image
          src={productDetails.image}
          alt={productDetails.title}
          width={560}
          height={560}
          className="h-full max-h-104 w-full object-contain"
          priority
        />
      </figure>
      <div className="flex flex-col gap-6 p-6 md:w-1/2 md:p-10">
        <div className="space-y-2">
          <Badge>{productDetails.category}</Badge>
          <h1 className="text-3xl font-semibold md:text-4xl">
            {productDetails.title}
          </h1>
        </div>

        <ProductDetailPurchase product={productDetails} />

        <RelatedVariants
          variants={productDetails.related_variants}
          category={productDetails.category}
        />

        <div className="space-y-5 border-t pt-5">
          <section className="space-y-2">
            <h2 className="text-lg font-semibold">Description</h2>
            <p className="leading-7 text-muted-foreground">
              {productDetails.description || "No description available."}
            </p>
          </section>
          {productDetails.attributes.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-lg font-semibold">Product details</h2>
              <dl className="grid gap-3 sm:grid-cols-2">
                {productDetails.attributes.map((attribute) => (
                  <div key={attribute.id} className="rounded-md bg-muted/50 p-3">
                    <dt className="text-sm font-semibold">{attribute.name}</dt>
                    <dd className="mt-1 text-muted-foreground">
                      {attribute.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </div>
      </div>
    </article>
  );
}

function ProductDetailsFallback() {
  return (
    <div className="flex min-h-96 w-full items-center justify-center rounded-xl border bg-card p-8">
      <span
        className="size-8 animate-spin rounded-full border-2 border-primary border-t-transparent"
        aria-label="Loading product"
      />
    </div>
  );
}

export default ProductDetails;
