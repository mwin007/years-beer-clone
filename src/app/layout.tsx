import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Fraunces } from "next/font/google";
import Link from "next/link";
import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { products } from "@/db/schema";
import { getCart } from "@/actions/cart";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const dynamic = "force-dynamic";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

export const metadata: Metadata = {
  title: "Years Non-Alcoholic Beer – Genuinely Brewed in the Midwest",
  description:
    "Genuinely brewed, genuinely good, non-alcoholic craft beer. Full flavor, under 0.5% ABV, zero hangovers.",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [cart, featuredBeers] = await Promise.all([
    getCart(),
    db
      .select()
      .from(products)
      .where(eq(products.isFeatured, true))
      .orderBy(asc(products.sortOrder)),
  ]);

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${fraunces.variable} scroll-smooth`}
    >
      <body className="min-h-screen font-sans antialiased">
        <SiteHeader cart={cart} featuredBeers={featuredBeers} />
        <main>{children}</main>

        <footer className="border-t border-ink/10 bg-ink text-cream">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-4 lg:px-8">
            <div>
              <p className="font-serif text-2xl font-black tracking-[0.22em]">
                YEARS
              </p>
              <p className="mt-3 text-sm text-cream/70">
                Midwestern non-alcoholic craft beer brewed with Lake Michigan
                water.
              </p>
            </div>
            <div>
              <h3 className="text-xs font-bold tracking-widest text-cream/50 uppercase">
                Shop
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/#beers" className="hover:underline">
                    Beer
                  </Link>
                </li>
                <li>
                  <Link href="/#merch" className="hover:underline">
                    Merch
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/cheers-to-years-gift-card"
                    className="hover:underline"
                  >
                    Gift Cards
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold tracking-widest text-cream/50 uppercase">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/#why-years" className="hover:underline">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link href="/#why-years" className="hover:underline">
                    Brewing Process
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/society-of-leisure-membership"
                    className="hover:underline"
                  >
                    Society of Leisure
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold tracking-widest text-cream/50 uppercase">
                Support
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-cream/85">
                <li>Contact Us</li>
                <li>Shipping (Up to 5 Business Days)</li>
                <li>Retail &amp; Wholesale</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-cream/10 py-6 text-center text-xs text-cream/50">
            © {new Date().getFullYear()} Years Beer Clone. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}
