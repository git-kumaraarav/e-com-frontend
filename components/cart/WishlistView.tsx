"use client";

import { useStore } from "@/lib/store";
import ProductActions from "@/components/product/ProductActions";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Alert } from "@/components/ui/alert";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { ProductCardDetails } from "@/components/product/ProductCardDetails";

export default function WishlistView() {
  const { wishlist, toggleWishlist, collectionError } = useStore();
  if (!wishlist.length)
    return (
      <Alert>
        Your wishlist is empty.{" "}
        <Link
          className="font-medium text-primary underline-offset-4 hover:underline"
          href="/"
        >
          Browse products
        </Link>
      </Alert>
    );
  return (
    <div className="space-y-4">
      {collectionError && (
        <p className="text-sm text-destructive" role="alert">
          {collectionError}
        </p>
      )}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {wishlist.map((product) => (
        <Card key={product.id} className="shadow">
          <Link
            href={`/${product.category}/${product.slug}`}
            className="block p-5"
          >
            <ProductCardDetails product={product} />
          </Link>
          <div className="p-5 pt-0">
            <ProductActions product={product} />
            <Button
              variant="ghost"
              size="sm"
              className="mt-2 w-full"
              onClick={() => toggleWishlist(product)}
            >
              <FontAwesomeIcon icon={faTrash} className="size-4" aria-hidden="true" />
              Remove from wishlist
            </Button>
          </div>
        </Card>
      ))}
      </div>
    </div>
  );
}
