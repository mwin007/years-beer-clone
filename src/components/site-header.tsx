import Link from "next/link";
import { ChevronDown, Menu } from "lucide-react";
import { CartDrawer } from "@/components/cart-drawer";
import { SearchDialog } from "@/components/search-dialog";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { CartSummary } from "@/actions/cart";
import type { Product } from "@/db/schema";
import { formatCents } from "@/lib/format";

interface SiteHeaderProps {
  cart: CartSummary;
  featuredBeers: Product[];
}

export function SiteHeader({ cart, featuredBeers }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/95 backdrop-blur">
      {/* Announcement Bar */}
      <div className="bg-ink px-4 py-2 text-center text-xs font-medium tracking-wide text-cream">
        <Link href="/#beers" className="hover:underline">
          Brewed for better Years — refreshing, bold, and made for everyone →
        </Link>
      </div>

      {/* Main Nav */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Mobile Menu Trigger */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="bg-cream">
              <SheetHeader>
                <SheetTitle className="font-serif text-xl tracking-[0.2em] text-ink">
                  YEARS
                </SheetTitle>
              </SheetHeader>
              <nav className="mt-8 flex flex-col gap-4 text-base font-semibold text-ink">
                <SheetClose asChild>
                  <Link href="/#beers">Shop Beer</Link>
                </SheetClose>
                <SheetClose asChild>
                  <Link href="/products/society-of-leisure-membership">
                    Join The Club
                  </Link>
                </SheetClose>
                <SheetClose asChild>
                  <Link href="/#why-years">Learn</Link>
                </SheetClose>
                <SheetClose asChild>
                  <Link href="/#merch">Merch</Link>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 text-sm font-semibold text-ink md:flex">
          <div className="group relative py-4">
            <Link
              href="/#beers"
              className="inline-flex items-center gap-1 hover:text-cobalt"
            >
              Shop <ChevronDown className="h-4 w-4" />
            </Link>
            <div className="pointer-events-none invisible absolute top-full left-0 w-[560px] translate-y-2 rounded-2xl border border-ink/10 bg-white p-5 opacity-0 shadow-xl transition group-hover:pointer-events-auto group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <div className="grid grid-cols-3 gap-4">
                {featuredBeers.map((beer) => (
                  <Link
                    key={beer.id}
                    href={`/products/${beer.slug}`}
                    className="rounded-xl bg-cream p-3 transition hover:bg-cream-dark"
                  >
                    <div
                      className="mb-2 h-2 w-10 rounded-full"
                      style={{ backgroundColor: beer.accentHex }}
                    />
                    <p className="text-xs text-ink/60">{beer.calories} cal</p>
                    <p className="font-serif text-base font-bold text-ink">
                      {beer.name}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-cobalt">
                      {formatCents(beer.priceCents)}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link
            href="/products/society-of-leisure-membership"
            className="hover:text-cobalt"
          >
            Join The Club
          </Link>
          <Link href="/#why-years" className="hover:text-cobalt">
            Learn
          </Link>
          <Link href="/#merch" className="hover:text-cobalt">
            Merch
          </Link>
        </nav>

        {/* Center Wordmark */}
        <Link
          href="/"
          className="font-serif text-2xl font-black tracking-[0.22em] text-ink"
        >
          YEARS
        </Link>

        {/* Right Utilities */}
        <div className="flex items-center gap-1">
          <SearchDialog />
          <CartDrawer cart={cart} />
        </div>
      </div>
    </header>
  );
}
