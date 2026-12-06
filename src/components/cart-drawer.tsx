"use client";

import { useTransition } from "react";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { updateCartItemQtyAction, type CartSummary } from "@/actions/cart";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { formatCents } from "@/lib/format";

export function CartDrawer({ cart }: { cart: CartSummary }) {
  const [isPending, startTransition] = useTransition();

  const updateQty = (itemId: number, nextQty: number) => {
    startTransition(async () => {
      await updateCartItemQtyAction(itemId, nextQty);
    });
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          className="relative rounded-full px-3 text-ink hover:bg-ink/5"
          aria-label={`Cart with ${cart.totalItems} items`}
        >
          <ShoppingBag className="h-5 w-5" />
          <span className="ml-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1.5 text-xs font-bold text-cream">
            {cart.totalItems}
          </span>
        </Button>
      </SheetTrigger>

      <SheetContent className="flex w-full flex-col bg-cream sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="font-serif text-2xl text-ink">
            Your Cart ({cart.totalItems})
          </SheetTitle>
        </SheetHeader>

        {cart.items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <ShoppingBag className="mb-4 h-12 w-12 text-ink/25" />
            <p className="text-lg font-semibold text-ink">Your cart is empty</p>
            <p className="mt-1 text-sm text-ink/65">
              Have an account? Log in to check out faster.
            </p>
          </div>
        ) : (
          <>
            <div className="mt-6 flex-1 space-y-4 overflow-y-auto pr-1">
              {cart.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-4 rounded-xl border border-ink/10 bg-white p-4"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="h-14 w-10 shrink-0 rounded-md"
                      style={{ backgroundColor: item.accentHex }}
                    />
                    <div>
                      <p className="font-semibold text-ink">{item.name}</p>
                      <p className="text-xs text-ink/60">
                        {item.packLabel} ·{" "}
                        {item.purchaseType === "subscription"
                          ? "Subscribe & Save 10% (Every 4 Wks)"
                          : "One-Time Purchase"}
                      </p>
                      <p className="mt-1 text-sm font-bold text-ink">
                        {formatCents(item.unitPriceCents)}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <button
                      onClick={() => updateQty(item.id, 0)}
                      disabled={isPending}
                      className="cursor-pointer text-ink/40 hover:text-ink"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <div className="flex items-center gap-1.5 rounded-full border border-ink/15 px-2 py-0.5">
                      <button
                        onClick={() => updateQty(item.id, item.quantity - 1)}
                        disabled={isPending}
                        className="cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-5 text-center text-xs font-bold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQty(item.id, item.quantity + 1)}
                        disabled={isPending}
                        className="cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Separator className="mb-4 bg-ink/10" />
              <div className="mb-4 flex items-center justify-between text-base font-bold text-ink">
                <span>Subtotal</span>
                <span>{formatCents(cart.subtotalCents)}</span>
              </div>
              <Button className="w-full rounded-full bg-ink py-6 text-base font-semibold text-cream hover:bg-cobalt">
                Proceed to Checkout
              </Button>
              <p className="mt-2 text-center text-xs text-ink/60">
                Shipping &amp; taxes calculated at checkout. Allow up to 5
                business days.
              </p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
