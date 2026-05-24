import Link from "next/link";
import { readMenuData } from "@/lib/data";

export async function SiteHeader() {
  const data = await readMenuData();

  return (
    <header className="border-b border-blush/60 bg-cream/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5 md:px-8">
        <Link href="/" className="group">
          <p className="font-display text-2xl font-medium tracking-wide text-forest md:text-[1.65rem]">
            {data.restaurantName}
          </p>
          <p className="label-caps mt-0.5 text-ink-muted/70 group-hover:text-gold transition-colors">
            {data.tagline}
          </p>
        </Link>

        <nav className="flex items-center gap-6 md:gap-8">
          <Link
            href="/"
            className="label-caps text-ink-muted hover:text-forest transition-colors hidden sm:block"
          >
            Menu
          </Link>
          <Link
            href="/archive"
            className="label-caps text-ink-muted hover:text-forest transition-colors"
          >
            Archive
          </Link>
          <Link
            href="/about"
            className="label-caps text-ink-muted hover:text-forest transition-colors"
          >
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
