import { notFound } from "next/navigation";
import Link from "next/link";
import { eq } from "drizzle-orm";
import { ArrowLeft } from "lucide-react";
import { db } from "@/db";
import { products } from "@/db/schema";
import { CanArtwork } from "@/components/can-artwork";
import { PurchaseBox } from "@/components/purchase-box";
import { Badge } from "@/components/ui/badge";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  const [product] = await db
    .select()
    .from(products)
    .where(eq(products.slug, slug))
    .limit(1);

  if (!product) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink/70 hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Shop
      </Link>

      <div className="mt-8 grid items-start gap-12 lg:grid-cols-2">
        <div className="flex min-h-[420px] items-center justify-center rounded-3xl border border-ink/10 bg-cream-dark/70 p-10">
          {product.category === "beer" ? (
            <CanArtwork
              name={product.name}
              styleLabel={product.styleLabel}
              accentHex={product.accentHex}
              calories={product.calories}
              className="h-80 w-auto drop-shadow-xl"
            />
          ) : (
            <div
              className="flex h-64 w-64 items-center justify-center rounded-2xl p-6 text-center font-serif text-2xl font-bold text-cream"
              style={{ backgroundColor: product.accentHex }}
            >
              {product.name}
            </div>
          )}
        </div>

        <div>
          <div className="flex items-center gap-2">
            <Badge className="rounded-full bg-ink text-cream">
              {product.styleLabel}
            </Badge>
            {product.calories !== null && (
              <Badge variant="outline" className="rounded-full border-ink/20">
                {product.calories} cal · {product.abvLabel}
              </Badge>
            )}
          </div>

          <h1 className="mt-4 font-serif text-4xl font-bold text-ink">
            {product.name}
          </h1>
          <p className="mt-2 text-lg font-medium text-cobalt">
            {product.tagline}
          </p>
          <p className="mt-4 leading-relaxed text-ink/75">
            {product.description}
          </p>

          <PurchaseBox product={product} />

          <p className="mt-4 text-xs text-ink/55">
            Due to demand and shipping logistics, please allow up to 5 business
            days for shipment.
          </p>
        </div>
      </div>
    </div>
  );
}
