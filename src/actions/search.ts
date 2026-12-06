"use server";

import { ilike, or, asc } from "drizzle-orm";
import { db } from "@/db";
import { products, type Product } from "@/db/schema";

export async function searchProductsAction(query: string): Promise<Product[]> {
  const trimmed = query.trim();

  if (!trimmed) {
    return db
      .select()
      .from(products)
      .orderBy(asc(products.sortOrder))
      .limit(6);
  }

  const pattern = `%${trimmed}%`;
  return db
    .select()
    .from(products)
    .where(
      or(
        ilike(products.name, pattern),
        ilike(products.styleLabel, pattern),
        ilike(products.tagline, pattern)
      )
    )
    .orderBy(asc(products.sortOrder))
    .limit(8);
}
