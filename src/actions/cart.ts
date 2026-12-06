"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { and, eq, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { cartItems, carts, products } from "@/db/schema";

const CART_COOKIE = "years_cart_id";

const addToCartSchema = z.object({
  productId: z.number().int().positive(),
  purchaseType: z.enum(["one_time", "subscription"]).default("one_time"),
  quantity: z.number().int().min(1).max(24).default(1),
});

export interface CartItemView {
  id: number;
  productId: number;
  slug: string;
  name: string;
  packLabel: string;
  accentHex: string;
  purchaseType: "one_time" | "subscription";
  quantity: number;
  unitPriceCents: number;
}

export interface CartSummary {
  items: CartItemView[];
  totalItems: number;
  subtotalCents: number;
}

async function getOrCreateCartId(): Promise<string> {
  const cookieStore = await cookies();
  const existing = cookieStore.get(CART_COOKIE)?.value;

  if (existing) {
    const found = await db
      .select({ id: carts.id })
      .from(carts)
      .where(eq(carts.id, existing))
      .limit(1);

    if (found[0]) return found[0].id;
  }

  const [created] = await db
    .insert(carts)
    .values({})
    .returning({ id: carts.id });
  if (!created) throw new Error("Failed to create cart");

  cookieStore.set(CART_COOKIE, created.id, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });

  return created.id;
}

export async function getCart(): Promise<CartSummary> {
  const cookieStore = await cookies();
  const cartId = cookieStore.get(CART_COOKIE)?.value;

  if (!cartId) {
    return { items: [], totalItems: 0, subtotalCents: 0 };
  }

  const rows = await db
    .select({
      id: cartItems.id,
      productId: cartItems.productId,
      slug: products.slug,
      name: products.name,
      packLabel: products.packLabel,
      accentHex: products.accentHex,
      purchaseType: cartItems.purchaseType,
      quantity: cartItems.quantity,
      unitPriceCents: cartItems.unitPriceCents,
    })
    .from(cartItems)
    .innerJoin(products, eq(cartItems.productId, products.id))
    .where(eq(cartItems.cartId, cartId));

  const totalItems = rows.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalCents = rows.reduce(
    (sum, item) => sum + item.quantity * item.unitPriceCents,
    0
  );

  return { items: rows, totalItems, subtotalCents };
}

export async function addToCartAction(
  rawInput: z.input<typeof addToCartSchema>
): Promise<{ ok: true } | { ok: false; error: string }> {
  const parsed = addToCartSchema.safeParse(rawInput);
  if (!parsed.success) {
    return { ok: false, error: "Invalid cart payload." };
  }

  const { productId, purchaseType, quantity } = parsed.data;
  const [product] = await db
    .select()
    .from(products)
    .where(eq(products.id, productId))
    .limit(1);

  if (!product) {
    return { ok: false, error: "Product not found." };
  }

  const discountPct =
    purchaseType === "subscription" ? product.subscriptionDiscountPct : 0;
  const unitPriceCents = Math.round(
    product.priceCents * ((100 - discountPct) / 100)
  );

  const cartId = await getOrCreateCartId();

  await db
    .insert(cartItems)
    .values({
      cartId,
      productId,
      purchaseType,
      intervalWeeks: purchaseType === "subscription" ? 4 : null,
      quantity,
      unitPriceCents,
    })
    .onConflictDoUpdate({
      target: [cartItems.cartId, cartItems.productId, cartItems.purchaseType],
      set: {
        quantity: sql`${cartItems.quantity} + ${quantity}`,
        unitPriceCents,
      },
    });

  revalidatePath("/");
  return { ok: true };
}

export async function updateCartItemQtyAction(
  itemId: number,
  quantity: number
): Promise<void> {
  const cookieStore = await cookies();
  const cartId = cookieStore.get(CART_COOKIE)?.value;
  if (!cartId) return;

  if (quantity <= 0) {
    await db
      .delete(cartItems)
      .where(and(eq(cartItems.id, itemId), eq(cartItems.cartId, cartId)));
  } else {
    await db
      .update(cartItems)
      .set({ quantity: Math.min(quantity, 24) })
      .where(and(eq(cartItems.id, itemId), eq(cartItems.cartId, cartId)));
  }

  revalidatePath("/");
}
