"use client";

import { useState, useTransition } from "react";
import { Check, Loader2 } from "lucide-react";
import { addToCartAction } from "@/actions/cart";
import { Button } from "@/components/ui/button";
import { formatCents } from "@/lib/format";
import type { Product } from "@/db/schema";

export function PurchaseBox({ product }: { product: Product }) {
  const canSubscribe = product.subscriptionDiscountPct > 0;
  const [purchaseType, setPurchaseType] = useState<"one_time" | "subscription">(
    "one_time"
  );
  const [isPending, startTransition] = useTransition();
  const [added, setAdded] = useState(false);

  const subPriceCents = Math.round(
    product.priceCents * ((100 - product.subscriptionDiscountPct) / 100)
  );
  const activePrice =
    purchaseType === "subscription" ? subPriceCents : product.priceCents;

  const handleAdd = () => {
    startTransition(async () => {
      const res = await addToCartAction({
        productId: product.id,
        purchaseType,
        quantity: 1,
      });
      if (res.ok) {
        setAdded(true);
        setTimeout(() => setAdded(false), 1800);
      }
    });
  };

  return (
    <div className="mt-8 space-y-3">
      <button
        type="button"
        onClick={() => setPurchaseType("one_time")}
        className={`flex w-full cursor-pointer items-center justify-between rounded-xl border p-4 text-left transition ${
          purchaseType === "one_time"
            ? "border-ink bg-white ring-2 ring-ink"
            : "border-ink/15 bg-white/60"
        }`}
      >
        <div>
          <p className="font-semibold text-ink">One-Time Purchase</p>
          <p className="text-xs text-ink/60">{product.packLabel}</p>
        </div>
        <span className="font-bold text-ink">
          {formatCents(product.priceCents)}
        </span>
      </button>

      {canSubscribe && (
        <button
          type="button"
          onClick={() => setPurchaseType("subscription")}
          className={`flex w-full cursor-pointer items-center justify-between rounded-xl border p-4 text-left transition ${
            purchaseType === "subscription"
              ? "border-cobalt bg-white ring-2 ring-cobalt"
              : "border-ink/15 bg-white/60"
          }`}
        >
          <div>
            <p className="font-semibold text-ink">
              Subscribe &amp; Save {product.subscriptionDiscountPct}%
            </p>
            <p className="text-xs text-ink/60">
              Deliver Every 4 Weeks · Pause or cancel anytime
            </p>
          </div>
          <div className="text-right">
            <span className="mr-2 text-xs text-ink/45 line-through">
              {formatCents(product.priceCents)}
            </span>
            <span className="font-bold text-cobalt">
              {formatCents(subPriceCents)}
            </span>
          </div>
        </button>
      )}

      <Button
        onClick={handleAdd}
        disabled={isPending}
        size="lg"
        className="mt-4 w-full rounded-full bg-ink py-6 text-base font-bold text-cream hover:bg-cobalt"
      >
        {isPending ? (
          <Loader2 className="h-5 w-5 animate-spin" />
        ) : added ? (
          <span className="inline-flex items-center gap-2">
            <Check className="h-5 w-5" /> Added to Cart
          </span>
        ) : (
          `Add To Cart — ${formatCents(activePrice)}`
        )}
      </Button>
    </div>
  );
}
