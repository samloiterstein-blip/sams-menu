import type { MenuSection, Season } from "@/lib/types";
import { NAV_GROUPS } from "@/lib/types";

function navLabel(
  group: (typeof NAV_GROUPS)[number],
  season?: Pick<Season, "cocktailSectionTitle">
) {
  if (group.id === "cocktails" && season?.cocktailSectionTitle) {
    return season.cocktailSectionTitle;
  }
  return group.label;
}

export function MenuSectionNav({
  menu,
  season,
}: {
  menu: MenuSection;
  season?: Pick<Season, "cocktailSectionTitle">;
}) {
  const groups = NAV_GROUPS.filter((group) =>
    group.sections.some((key) => (menu[key] ?? []).length > 0)
  );

  if (groups.length === 0) return null;

  return (
    <nav
      aria-label="Menu sections"
      className="flex flex-wrap justify-center gap-x-8 gap-y-3 mb-16 md:mb-24"
    >
      {groups.map((group) => (
        <a
          key={group.id}
          href={`#${group.id}`}
          className="label-caps text-ink-muted hover:text-forest transition-colors"
        >
          {navLabel(group, season)}
        </a>
      ))}
    </nav>
  );
}
