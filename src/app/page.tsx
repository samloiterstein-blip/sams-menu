import Link from "next/link";
import { MenuDisplay } from "@/components/menu-display";
import { MenuHero } from "@/components/menu-hero";
import { MenuSectionNav } from "@/components/menu-section-nav";
import { getCurrentSeason } from "@/lib/data";

export default async function HomePage() {
  const season = await getCurrentSeason();

  if (!season) {
    return (
      <div className="mx-auto max-w-5xl px-6 py-24 md:px-8 text-center">
        <p className="label-caps text-forest/60 mb-4">Sam&apos;s Menu</p>
        <h1 className="font-display text-4xl text-forest mb-6">No menu published</h1>
        <p className="text-ink-muted mb-8 max-w-md mx-auto">
          The current seasonal menu has not yet been published. Please check back soon.
        </p>
        <Link href="/archive" className="label-caps text-forest hover:text-forest-light transition-colors">
          Browse the archive →
        </Link>
      </div>
    );
  }

  return (
    <>
      <MenuHero season={season} />

      <div className="mx-auto max-w-5xl px-6 py-14 md:px-8 md:py-20">
        <MenuSectionNav menu={season.menu} season={season} />
        <MenuDisplay menu={season.menu} season={season} />
      </div>
    </>
  );
}
