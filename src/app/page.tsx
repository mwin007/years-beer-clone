import Link from "next/link";
import { asc, eq, ne } from "drizzle-orm";
import { Droplets, ShieldCheck, Sparkles } from "lucide-react";
import { db } from "@/db";
import { products } from "@/db/schema";
import { BeerCard } from "@/components/beer-card";
import { CanArtwork } from "@/components/can-artwork";
import { NewsletterForm } from "@/components/newsletter-form";
import { Button } from "@/components/ui/button";
import { formatCents } from "@/lib/format";

const MARQUEE_ITEMS = [
  "Full Flavor. Under 0.5% ABV",
  "Zero Hangovers",
  "Made in the Midwest",
  "Better Beer for Better Years",
];

export default async function HomePage() {
  const [beers, merchItems] = await Promise.all([
    db
      .select()
      .from(products)
      .where(eq(products.category, "beer"))
      .orderBy(asc(products.sortOrder)),
    db
      .select()
      .from(products)
      .where(ne(products.category, "beer"))
      .orderBy(asc(products.sortOrder)),
  ]);

  return (
    <>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-cobalt text-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-amber uppercase">
              Chicago &amp; Milwaukee · Under 0.5% ABV
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
              Genuinely brewed, genuinely good, non-alcoholic.
            </h1>
            <p className="mt-6 max-w-lg text-base text-cream/85 sm:text-lg">
              Craft beer taste with fresh Lake Michigan water — built for long
              nights and early mornings.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-cream px-8 text-base font-bold text-ink hover:bg-amber hover:text-ink"
              >
                <Link href="#beers">Shop Now</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-cream/40 bg-transparent px-8 text-base text-cream hover:bg-cream/10 hover:text-cream"
              >
                <Link href="#why-years">Brewing Process</Link>
              </Button>
            </div>
          </div>

          <div className="flex items-end justify-center gap-4">
            {beers.map((beer, idx) => (
              <div
                key={beer.id}
                className={idx === 1 ? "-translate-y-4 scale-110" : "opacity-95"}
              >
                <CanArtwork
                  name={beer.name}
                  styleLabel={beer.styleLabel}
                  accentHex={beer.accentHex}
                  calories={beer.calories}
                  className="h-56 w-auto drop-shadow-2xl sm:h-64"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Core Trio Grid: "Three beers, no hangovers" */}
      <section
        id="beers"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl font-bold text-ink sm:text-4xl">
            Three beers, no hangovers
          </h2>
          <p className="mt-2 text-sm text-ink/65">
            Buy a 6-pack once or subscribe every 4 weeks to save 10%.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {beers.map((beer) => (
            <BeerCard key={beer.id} product={beer} />
          ))}
        </div>
      </section>

      {/* 3. Editorial Quote Banner */}
      <section className="bg-ink py-20 text-center text-cream">
        <div className="mx-auto max-w-4xl px-4">
          <blockquote className="font-serif text-3xl leading-snug font-bold sm:text-5xl">
            “You can drink a ton of these and not get f*cked up at all.”
          </blockquote>
          <p className="mt-5 text-sm font-semibold tracking-widest text-amber uppercase">
            – John Mulaney
          </p>
          <Button
            asChild
            size="lg"
            className="mt-8 rounded-full bg-cream px-8 font-bold text-ink hover:bg-amber"
          >
            <Link href="#beers">Shop now</Link>
          </Button>
        </div>
      </section>

      {/* 4. Infinite Marquee */}
      <div className="overflow-hidden border-y border-ink/10 bg-amber py-3.5 text-ink">
        <div className="flex w-max animate-marquee gap-10 text-sm font-extrabold tracking-widest uppercase">
          {[
            ...MARQUEE_ITEMS,
            ...MARQUEE_ITEMS,
            ...MARQUEE_ITEMS,
            ...MARQUEE_ITEMS,
          ].map((text, idx) => (
            <span key={idx} className="inline-flex items-center gap-10">
              {text}
              <span aria-hidden="true">•</span>
            </span>
          ))}
        </div>
      </div>

      {/* 5. Three Value Pillars */}
      <section
        id="why-years"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-2xl border border-ink/10 bg-white p-8">
            <Sparkles className="h-8 w-8 text-cobalt" />
            <h3 className="mt-5 font-serif text-2xl font-bold text-ink">
              Full Flavor, Zero Hangover
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              Craft beer taste with less than 0.5% ABV — enjoy your night and
              your morning.
            </p>
          </div>

          <div className="rounded-2xl border border-ink/10 bg-white p-8">
            <Droplets className="h-8 w-8 text-cobalt" />
            <h3 className="mt-5 font-serif text-2xl font-bold text-ink">
              NA, brewed like regular beer
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              Made with fresh Lake Michigan water for authentic, crisp
              refreshment.
            </p>
          </div>

          <div className="rounded-2xl border border-ink/10 bg-white p-8">
            <ShieldCheck className="h-8 w-8 text-cobalt" />
            <h3 className="mt-5 font-serif text-2xl font-bold text-ink">
              Honest Ingredients
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              Non-GMO, and vegan — quality you can feel good about.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Merch, Club & Gift Cards */}
      <section
        id="merch"
        className="border-t border-ink/10 bg-cream-dark/60 py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="font-serif text-3xl font-bold text-ink">
                Merch &amp; Club
              </h2>
              <p className="mt-1 text-sm text-ink/65">
                Rep the Midwest leisure lifestyle.
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {merchItems.map((item) => (
              <Link
                key={item.id}
                href={`/products/${item.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-ink/10 bg-white p-6 transition hover:border-cobalt"
              >
                <div>
                  <div
                    className="mb-4 flex h-36 items-center justify-center rounded-xl text-xs font-bold tracking-widest text-cream uppercase"
                    style={{ backgroundColor: item.accentHex }}
                  >
                    {item.styleLabel}
                  </div>
                  <h3 className="font-serif text-lg font-bold text-ink group-hover:text-cobalt">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs text-ink/65">{item.tagline}</p>
                </div>
                <p className="mt-4 text-base font-bold text-ink">
                  {formatCents(item.priceCents)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Social & Newsletter Capture */}
      <section className="mx-auto max-w-4xl px-4 py-20 text-center">
        <p className="text-sm font-bold tracking-widest text-cobalt uppercase">
          @yearsbeer
        </p>
        <h2 className="mt-2 font-serif text-3xl font-bold text-ink sm:text-4xl">
          SUBSCRIBE TO GET 10% OFF
        </h2>
        <p className="mt-2 text-sm text-ink/70">
          Subscribe for store updates and discounts.
        </p>
        <NewsletterForm />
      </section>
    </>
  );
}
