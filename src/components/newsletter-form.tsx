"use client";

import { useActionState } from "react";
import { ArrowRight } from "lucide-react";
import {
  subscribeNewsletterAction,
  type NewsletterState,
} from "@/actions/newsletter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const initialState: NewsletterState = { status: "idle", message: "" };

export function NewsletterForm() {
  const [state, formAction, isPending] = useActionState(
    subscribeNewsletterAction,
    initialState
  );

  return (
    <form action={formAction} className="mx-auto mt-6 max-w-md">
      <div className="flex gap-2">
        <Input
          type="email"
          name="email"
          required
          placeholder="Email address"
          className="h-12 rounded-full border-ink/20 bg-white px-5 text-ink"
        />
        <Button
          type="submit"
          disabled={isPending}
          className="h-12 rounded-full bg-ink px-6 text-cream hover:bg-cobalt"
        >
          {isPending ? "..." : <ArrowRight className="h-5 w-5" />}
        </Button>
      </div>
      {state.message ? (
        <p
          className={`mt-3 text-sm font-medium ${
            state.status === "error" ? "text-red-600" : "text-emerald-700"
          }`}
        >
          {state.message}
        </p>
      ) : (
        <p className="mt-3 text-xs text-ink/60">
          Your information is safe with us. We will never spam you.
        </p>
      )}
    </form>
  );
}
