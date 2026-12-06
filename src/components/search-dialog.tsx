"use client";

import { useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { searchProductsAction } from "@/actions/search";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { formatCents } from "@/lib/format";
import type { Product } from "@/db/schema";

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [, startTransition] = useTransition();

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => {
      startTransition(async () => {
        const rows = await searchProductsAction(query);
        setResults(rows);
      });
    }, 150);
    return () => clearTimeout(timer);
  }, [query, open]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full text-ink hover:bg-ink/5"
          aria-label="Search products"
        >
          <Search className="h-5 w-5" />
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-cream sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-serif text-xl text-ink">
            Search Years Beer
          </DialogTitle>
        </DialogHeader>
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search beers, koozies, shirts, gift cards..."
          className="bg-white"
          autoFocus
        />
        <div className="mt-2 max-h-80 space-y-2 overflow-y-auto">
          {results.length === 0 ? (
            <p className="py-6 text-center text-sm text-ink/60">
              No matching products found.
            </p>
          ) : (
            results.map((item) => (
              <Link
                key={item.id}
                href={`/products/${item.slug}`}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl border border-ink/10 bg-white px-4 py-3 transition hover:border-cobalt"
              >
                <div>
                  <p className="font-semibold text-ink">{item.name}</p>
                  <p className="text-xs text-ink/60">{item.styleLabel}</p>
                </div>
                <span className="text-sm font-bold text-ink">
                  {formatCents(item.priceCents)}
                </span>
              </Link>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
