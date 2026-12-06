import { config } from "dotenv";

config({ path: ".env.local" });
config();

import { db } from "./index";
import { products, productVariants } from "./schema";

async function seed() {
  const seedProducts = [
    {
      slug: "classic-pale",
      name: "Classic Pale",
      styleLabel: "Non-Alcoholic Pale Ale",
      tagline: "Crisp. Clean. Crusher.",
      description:
        "Brewed like the early craft classics. Cascade, Citra, and Centennial bring bright grapefruit, citrus peel, and a touch of pine over a crisp, balanced base.",
      category: "beer" as const,
      calories: 70,
      abvLabel: "< 0.5% ABV",
      packLabel: "6-Pack",
      priceCents: 1399,
      subscriptionDiscountPct: 10,
      accentHex: "#2F6F4E",
      isFeatured: true,
      sortOrder: 1,
    },
    {
      slug: "original-pilsner",
      name: "Original Pilsner",
      styleLabel: "Non-Alcoholic Pilsner",
      tagline: "Smooth. Hoppy. Bright.",
      description:
        "Floral, lightly herbal, a touch of spice, then a dry finish that makes you want another sip. The classic you reach for any time of day, minus the alcohol.",
      category: "beer" as const,
      calories: 50,
      abvLabel: "< 0.5% ABV",
      packLabel: "6-Pack",
      priceCents: 1399,
      subscriptionDiscountPct: 10,
      accentHex: "#1B4D89",
      isFeatured: true,
      sortOrder: 2,
    },
    {
      slug: "belgian-wit",
      name: "Belgian Wit",
      styleLabel: "Non-Alcoholic Belgian-Style Wheat",
      tagline: "Rich. Citrusy. Slightly Sweet.",
      description:
        "Naturally hazy with a soft, silky body. Orange leads the way, lifted by zesty aromatics, with a light touch of coriander for subtle spice and a bright finish.",
      category: "beer" as const,
      calories: 60,
      abvLabel: "< 0.5% ABV",
      packLabel: "6-Pack",
      priceCents: 1399,
      subscriptionDiscountPct: 10,
      accentHex: "#D97724",
      isFeatured: true,
      sortOrder: 3,
    },
    {
      slug: "animals-short-sleeve-t-shirt",
      name: "Animals Short Sleeve T-Shirt",
      styleLabel: "Apparel",
      tagline: "Heavyweight combed cotton.",
      description: "Relaxed-fit midwestern brewery graphic tee.",
      category: "merch" as const,
      calories: null,
      abvLabel: null,
      packLabel: "S – 2XL",
      priceCents: 3499,
      subscriptionDiscountPct: 0,
      accentHex: "#112236",
      isFeatured: false,
      sortOrder: 4,
    },
    {
      slug: "beer-koozie",
      name: "Beer Koozie",
      styleLabel: "Can & Bottle Sleeves",
      tagline: "Keep your 12oz cans ice cold.",
      description: "Collapsible foam can koozie in White or Heritage Blue.",
      category: "merch" as const,
      calories: null,
      abvLabel: null,
      packLabel: "White / Blue",
      priceCents: 799,
      subscriptionDiscountPct: 0,
      accentHex: "#1B4D89",
      isFeatured: false,
      sortOrder: 5,
    },
    {
      slug: "society-of-leisure-membership",
      name: "Society of Leisure Membership (1 Year)",
      styleLabel: "Club Membership",
      tagline: "Member perks, drops & discounts.",
      description: "1-year membership to the Years Beer Society of Leisure.",
      category: "membership" as const,
      calories: null,
      abvLabel: null,
      packLabel: "1 Year",
      priceCents: 2900,
      subscriptionDiscountPct: 0,
      accentHex: "#8C3B2B",
      isFeatured: false,
      sortOrder: 6,
    },
    {
      slug: "cheers-to-years-gift-card",
      name: "Cheers to Years Gift Card",
      styleLabel: "Digital Gift Card",
      tagline: "Good for beer and merch.",
      description: "Delivered instantly by email with no expiration.",
      category: "gift_card" as const,
      calories: null,
      abvLabel: null,
      packLabel: "$25.00",
      priceCents: 2500,
      subscriptionDiscountPct: 0,
      accentHex: "#D98A2B",
      isFeatured: false,
      sortOrder: 7,
    },
  ];

  for (const item of seedProducts) {
    const [inserted] = await db
      .insert(products)
      .values(item)
      .onConflictDoNothing({ target: products.slug })
      .returning();

    if (inserted) {
      await db
        .insert(productVariants)
        .values({
          productId: inserted.id,
          label: item.packLabel,
          sku: `YB-${item.slug.toUpperCase()}`,
          priceCents: item.priceCents,
        })
        .onConflictDoNothing();
    }
  }

  console.log("Seeded Years Beer catalog.");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
