"use server";

import { z } from "zod";
import { db } from "@/db";
import { newsletterSubscribers } from "@/db/schema";

const emailSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
});

export interface NewsletterState {
  status: "idle" | "success" | "error";
  message: string;
}

export async function subscribeNewsletterAction(
  _prevState: NewsletterState,
  formData: FormData
): Promise<NewsletterState> {
  const parsed = emailSchema.safeParse({ email: formData.get("email") });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Invalid email address.",
    };
  }

  await db
    .insert(newsletterSubscribers)
    .values({ email: parsed.data.email.toLowerCase() })
    .onConflictDoNothing({ target: newsletterSubscribers.email });

  return {
    status: "success",
    message:
      "You're on the list — use code YEARS10 for 10% off your first order.",
  };
}
