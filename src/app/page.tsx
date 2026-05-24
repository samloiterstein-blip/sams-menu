import Link from "next/link";
import { MenuDisplay } from "@/components/menu-display";
import { MenuHero } from "@/components/menu-hero";
import { getCurrentSeason } from "@/lib/data";
import { SECTION_LABELS } from "@/lib/types";
import type { CourseSection } from "@/lib/types";

const NAV_ORDER: CourseSection[] = [
  "cocktails",
  "firstCourse",
  "secondCourse",
  "thirdCourse",
];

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
        <nav
          aria-label="Menu sections"
          className="flex flex-wrap justify-center gap-x-8 gap-y-3 mb-16 md:mb-24"
        >
          {NAV_ORDER.map((key) => {
            const count = season.menu[key].length;
            if (count === 0) return null;
            return (
              <a
                key={key}
                href={`#${key}`}
                className="label-caps text-ink-muted hover:text-forest transition-colors"
              >
                {key === "cocktails" && season.cocktailSectionTitle
                  ? season.cocktailSectionTitle
                  : SECTION_LABELS[key]}
              </a>
            );
          })}
        </nav>

        <MenuDisplay menu={season.menu} season={season} />
      </div>
    </>
  );
}
