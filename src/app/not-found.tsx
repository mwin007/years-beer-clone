import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <p className="text-xs font-bold tracking-[0.2em] text-cobalt uppercase">
        404 · Page Not Found
      </p>
      <h1 className="mt-3 font-serif text-4xl font-bold text-ink">
        This cooler is empty.
      </h1>
      <p className="mt-3 text-sm text-ink/70">
        The product or page you&apos;re looking for isn&apos;t here.
      </p>
      <Button asChild className="mt-8 rounded-full bg-ink px-8 text-cream hover:bg-cobalt">
        <Link href="/">Back to Shop</Link>
      </Button>
    </div>
  );
}
