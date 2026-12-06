"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { Check, Loader2 } from "lucide-react";
import { addToCartAction } from "@/actions/cart";
import { CanArtwork } from "@/components/can-artwork";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCents } from "@/lib/format";
import type { Product } from "@/db/schema";

interface BeerCardProps {
  product: Product;
}

export function BeerCard({ product }: BeerCardProps) {
  const [isPending, startTransition] = useTransition();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    startTransition(async () => {
      const res = await addToCartAction({
        productId: product.id,
        purchaseType: "one_time",
        quantity: 1,
      });
      if (res.ok) {
        setJustAdded(true);
        setTimeout(() => setJustAdded(false), 1800);
      }
    });
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm transition hover:shadow-md">
      <Link
        href={`/products/${product.slug}`}
        className="relative flex flex-col items-center justify-center bg-cream-dark/70 px-6 pt-8 pb-6"
      >
        <div className="mb-4 flex w-full items-center justify-between text-xs font-semibold tracking-wide text-ink/80">
          <span>{product.tagline}</span>
          {product.calories !== null && (
            <Badge
              variant="secondary"
              className="rounded-full bg-white text-ink shadow-xs"
            >
              {product.calories} cal
            </Badge>
          )}
        </div>

        <CanArtwork
          name={product.name}
          styleLabel={product.styleLabel}
          accentHex={product.accentHex}
          calories={product.calories}
          className="h-56 w-auto transition duration-300 group-hover:-translate-y-1.5 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <p className="text-xs font-semibold tracking-wider text-ink/60 uppercase">
            {product.styleLabel}
          </p>
          <Link href={`/products/${product.slug}`}>
            <h3 className="mt-1 font-serif text-2xl font-bold text-ink hover:text-cobalt">
              {product.name}
            </h3>
          </Link>
          <p className="mt-2 text-sm text-ink/70">
            {product.packLabel} | One-Time Purchase
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <span className="text-lg font-bold text-ink">
            {formatCents(product.priceCents)}
          </span>
          <Button
            onClick={handleAdd}
            disabled={isPending}
            className="min-w-36 rounded-full bg-ink text-cream hover:bg-cobalt"
          >
            {isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : justAdded ? (
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4" /> Added
              </span>
            ) : (
              "Add To Cart"
            )}
          </Button>
        </div>
      </div>
    </article>
  );
}
