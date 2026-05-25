import type { DinnerSection, MenuItem, MenuSection, NavGroupId, Season } from "@/lib/types";
import { NAV_GROUPS, SECTION_LABELS } from "@/lib/types";
import { BotanicalDivider } from "./botanical-divider";
import { CocktailCard } from "./cocktail-card";
import { MenuItemCard } from "./menu-item-card";

function CocktailSection({
  menu,
  season,
}: {
  menu: MenuSection;
  season?: Pick<
    Season,
    | "subtitle"
    | "cocktailSectionTitle"
    | "cocktailSectionSubtitle"
    | "digestifSectionTitle"
    | "digestifSectionSubtitle"
  >;
}) {
  const dinner = menu.cocktails.filter(
    (item) => !item.group || item.group === "dinner"
  );
  const digestif = menu.cocktails.filter((item) => item.group === "digestif");

  if (menu.cocktails.length === 0) return null;

  const dinnerGroups: { category: string; items: typeof dinner }[] = [];
  for (const item of dinner) {
    const category = item.category ?? "";
    const last = dinnerGroups[dinnerGroups.length - 1];
    if (last && last.category === category) {
      last.items.push(item);
    } else {
      dinnerGroups.push({ category, items: [item] });
    }
  }

  let cardIndex = 0;

  return (
    <section id="cocktails">
      <div className="text-center mb-12 md:mb-14">
        <p className="label-caps text-forest/60 mb-3">01</p>
        <h2 className="font-display text-2xl md:text-[2rem] font-medium text-forest tracking-wide">
          {season?.cocktailSectionTitle ?? SECTION_LABELS.cocktails}
        </h2>
        {season?.cocktailSectionSubtitle && (
          <p className="mt-4 max-w-xl mx-auto text-[0.9375rem] leading-[1.75] text-ink-muted">
            {season.cocktailSectionSubtitle}
          </p>
        )}
      </div>

      <div className="space-y-20 md:space-y-28 max-w-4xl mx-auto">
        {dinnerGroups.map((group) => (
          <div key={group.category || "cocktails"}>
            {group.category && (
              <h3 className="font-display text-lg md:text-xl font-medium text-forest/90 tracking-wide text-center mb-12 md:mb-14">
                {group.category}
              </h3>
            )}
            <div className="grid gap-20 md:gap-28">
              {group.items.map((item) => {
                const index = cardIndex;
                cardIndex += 1;
                return <CocktailCard key={item.id} item={item} index={index} />;
              })}
            </div>
          </div>
        ))}
      </div>

      {digestif.length > 0 && (
        <>
          <div className="my-16 md:my-20 max-w-4xl mx-auto">
            <BotanicalDivider />
          </div>
          <div className="text-center mb-12 md:mb-14">
            <h3 className="font-display text-xl md:text-2xl font-medium text-forest tracking-wide">
              {season?.digestifSectionTitle ?? "After Dinner"}
            </h3>
            {season?.digestifSectionSubtitle && (
              <p className="mt-2 label-caps text-[0.625rem] text-ink-muted/70">
                {season.digestifSectionSubtitle}
              </p>
            )}
          </div>
          <div className="grid gap-20 md:gap-28 max-w-4xl mx-auto">
            {digestif.map((item, index) => (
              <CocktailCard
                key={item.id}
                item={item}
                index={dinner.length + index}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

function FoodItems({
  items,
  useWideLayout,
}: {
  items: MenuItem[];
  useWideLayout: boolean;
}) {
  return (
    <div
      className={`grid gap-14 md:gap-16 ${
        useWideLayout ? "max-w-4xl mx-auto" : "max-w-2xl mx-auto"
      }`}
    >
      {items.map((item, index) => (
        <MenuItemCard key={item.id} item={item} index={index} />
      ))}
    </div>
  );
}

function GroupedFoodSection({
  groupId,
  sections,
  menu,
  sectionIndex,
  sectionSubtitles,
}: {
  groupId: NavGroupId;
  sections: (typeof NAV_GROUPS)[number]["sections"];
  menu: MenuSection;
  sectionIndex: number;
  sectionSubtitles?: Partial<Record<DinnerSection, string>>;
}) {
  const activeSections = sections.filter((key) => (menu[key] ?? []).length > 0);
  if (activeSections.length === 0) return null;

  const groupLabel = NAV_GROUPS.find((g) => g.id === groupId)?.label ?? groupId;
  const subtitle =
    groupId === "sides" ? sectionSubtitles?.sides : undefined;
  const showSubheadings = activeSections.length > 1;

  return (
    <section id={groupId}>
      {sectionIndex > 1 && <BotanicalDivider />}
      <div className="text-center mb-12 md:mb-14">
        <p className="label-caps text-forest/60 mb-3">
          {String(sectionIndex).padStart(2, "0")}
        </p>
        <h2 className="font-display text-2xl md:text-[2rem] font-medium text-forest tracking-wide">
          {groupLabel}
        </h2>
        {subtitle && (
          <p className="mt-3 label-caps text-[0.625rem] text-ink-muted/70">
            {subtitle}
          </p>
        )}
      </div>

      <div className="space-y-16 md:space-y-20">
        {activeSections.map((sectionKey) => {
          const items = (menu[sectionKey] ?? []) as MenuItem[];
          const useWideLayout = items.some((item) => item.image);

          return (
            <div key={sectionKey}>
              {showSubheadings && (
                <h3 className="font-display text-lg md:text-xl font-medium text-forest/90 tracking-wide text-center mb-10 md:mb-12">
                  {SECTION_LABELS[sectionKey]}
                </h3>
              )}
              <FoodItems items={items} useWideLayout={useWideLayout} />
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function MenuDisplay({
  menu,
  season,
}: {
  menu: MenuSection;
  season?: Pick<
    Season,
    | "subtitle"
    | "cocktailSectionTitle"
    | "cocktailSectionSubtitle"
    | "digestifSectionTitle"
    | "digestifSectionSubtitle"
    | "sectionSubtitles"
  >;
}) {
  let sectionIndex = 0;

  return (
    <div className="space-y-20 md:space-y-28">
      {NAV_GROUPS.map((group) => {
        const hasContent = group.sections.some(
          (key) => (menu[key] ?? []).length > 0
        );
        if (!hasContent) return null;

        if (group.id === "cocktails") {
          sectionIndex += 1;
          return <CocktailSection key={group.id} menu={menu} season={season} />;
        }

        sectionIndex += 1;
        return (
          <GroupedFoodSection
            key={group.id}
            groupId={group.id}
            sections={group.sections}
            menu={menu}
            sectionIndex={sectionIndex}
            sectionSubtitles={season?.sectionSubtitles}
          />
        );
      })}
    </div>
  );
}
