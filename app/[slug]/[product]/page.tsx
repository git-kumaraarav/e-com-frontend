import { Suspense } from "react";
import { connection } from "next/server";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeadset,
  faIndianRupeeSign,
  faShieldHalved,
} from "@fortawesome/free-solid-svg-icons";
import type { Product } from "@/types/backend";
import { Badge } from "@/components/ui/badge";
import { getProduct, listSizeVariants } from "@/lib/api";
import { attachSizeVariantIds } from "@/lib/product";
import { ProductDetailPurchase } from "@/components/product/ui/ProductDetailPurchase";
import { ProductImageGallery } from "@/components/product/ui/ProductImageGallery";
import { RelatedVariants } from "@/components/product/ui/RelatedVariants";
import { ExpandableDescription } from "@/components/product/ui/ExpandableDescription";

const shoppingBenefits = [
  { icon: faHeadset, label: "24x7 Support" },
  { icon: faIndianRupeeSign, label: "Easy Returns" },
  { icon: faShieldHalved, label: "Quality Assured" },
];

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
    <div className="mx-auto grid w-full max-w-content items-start gap-layout lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
      <section
        aria-label={`Images and shopping benefits for ${productDetails.title}`}
        className="min-w-0 rounded-3xl border border-border/70 bg-card p-card shadow-sm sm:p-6 lg:p-8"
      >
        <ProductImageGallery
          title={productDetails.title}
          primaryImage={productDetails.image}
          images={productDetails.images}
        />
      </section>
      <article className="min-w-0 rounded-3xl border border-border/70 bg-card p-card shadow-sm sm:p-6 lg:p-8 scrollbar-thin scrollbar-track-card scrollbar-thumb-border/70 overflow-y-auto">
        <div className="flex flex-col gap-6">
          <header className="space-y-3">
            <Badge className="bg-primary/5 px-3 py-1 text-[11px] uppercase tracking-wider">
              {productDetails.category}
            </Badge>
            <h1 className="text-balance font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              {productDetails.title}
            </h1>
          </header>

          <ProductDetailPurchase product={productDetails} />

          <ul
            aria-label="Shopping benefits"
            className="mt-5 grid grid-cols-3 gap-2 pt-4 sm:gap-4"
          >
            {shoppingBenefits.map((benefit) => (
              <li
                key={benefit.label}
                className="flex min-w-0 flex-col items-center gap-2 text-center"
              >
                <span className="flex size-9 items-center justify-center rounded-lg border border-border/70 bg-background text-primary shadow-xs">
                  <FontAwesomeIcon
                    icon={benefit.icon}
                    className="size-4"
                    aria-hidden="true"
                  />
                </span>
                <span className="max-w-[12ch] text-balance text-[11px] leading-4 text-muted-foreground sm:text-xs">
                  {benefit.label}
                </span>
              </li>
            ))}
          </ul>
          <RelatedVariants
            variants={productDetails.related_variants}
            category={productDetails.category}
          />
        </div>
        <div className="space-y-6 pt-6">
          <section className="space-y-2.5">
            <h2 className="font-heading text-lg font-semibold">Description</h2>
            <ExpandableDescription
              text={productDetails.description || "No description available."}
            />
          </section>
          {productDetails.attributes.length > 0 && (
            <section className="space-y-3.5">
              <h2 className="font-heading text-lg font-semibold">
                Product details
              </h2>
              <dl className="grid gap-2.5 sm:grid-cols-2">
                {productDetails.attributes.map((attribute) => (
                  <div
                    key={attribute.id}
                    className="min-w-0 rounded-xl border border-border/60 bg-muted/35 px-4 py-3"
                  >
                    <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      {attribute.name}
                    </dt>
                    <dd className="mt-1 break-words text-sm font-medium">
                      {attribute.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </div>
      </article>


    </div>
  );
}

function ProductDetailsFallback() {
  return (
    <div className="flex min-h-96 w-full items-center justify-center rounded-xl border bg-card p-card">
      <span
        className="size-8 animate-spin rounded-full border-2 border-primary border-t-transparent"
        aria-label="Loading product"
      />
    </div>
  );
}

export default ProductDetails;
