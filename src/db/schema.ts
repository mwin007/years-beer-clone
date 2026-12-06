import {
  pgTable,
  pgEnum,
  serial,
  text,
  integer,
  boolean,
  timestamp,
  uuid,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export const productCategoryEnum = pgEnum("product_category", [
  "beer",
  "merch",
  "gift_card",
  "membership",
]);

export const purchaseTypeEnum = pgEnum("purchase_type", [
  "one_time",
  "subscription",
]);

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  styleLabel: text("style_label").notNull(),
  tagline: text("tagline").notNull(),
  description: text("description").notNull(),
  category: productCategoryEnum("category").notNull(),
  calories: integer("calories"),
  abvLabel: text("abv_label"),
  packLabel: text("pack_label").notNull(),
  priceCents: integer("price_cents").notNull(),
  subscriptionDiscountPct: integer("subscription_discount_pct")
    .notNull()
    .default(0),
  accentHex: text("accent_hex").notNull().default("#1B4D89"),
  isFeatured: boolean("is_featured").notNull().default(false),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const productVariants = pgTable("product_variants", {
  id: serial("id").primaryKey(),
  productId: integer("product_id")
    .notNull()
    .references(() => products.id, { onDelete: "cascade" }),
  label: text("label").notNull(),
  sku: text("sku").notNull().unique(),
  priceCents: integer("price_cents").notNull(),
  stockQty: integer("stock_qty").notNull().default(100),
});

export const carts = pgTable("carts", {
  id: uuid("id").defaultRandom().primaryKey(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const cartItems = pgTable(
  "cart_items",
  {
    id: serial("id").primaryKey(),
    cartId: uuid("cart_id")
      .notNull()
      .references(() => carts.id, { onDelete: "cascade" }),
    productId: integer("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    variantId: integer("variant_id").references(() => productVariants.id, {
      onDelete: "set null",
    }),
    purchaseType: purchaseTypeEnum("purchase_type")
      .notNull()
      .default("one_time"),
    intervalWeeks: integer("interval_weeks"),
    quantity: integer("quantity").notNull().default(1),
    unitPriceCents: integer("unit_price_cents").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("cart_item_unique_idx").on(
      table.cartId,
      table.productId,
      table.purchaseType
    ),
  ]
);

export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  discountCode: text("discount_code").notNull().default("YEARS10"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Product = typeof products.$inferSelect;
export type ProductVariant = typeof productVariants.$inferSelect;
