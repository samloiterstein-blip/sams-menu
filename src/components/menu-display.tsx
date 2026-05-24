import type { MenuSection, Season } from "@/lib/types";
import { SECTION_LABELS } from "@/lib/types";
import { BotanicalDivider } from "./botanical-divider";
import { CocktailCard } from "./cocktail-card";
import { MenuItemCard } from "./menu-item-card";

const SECTION_ORDER = [
  "cocktails",
  "firstCourse",
  "secondCourse",
  "thirdCourse",
] as const;

function CocktailSection({
  menu,
  season,
}: {
  menu: MenuSection;
  season?: Pick<
    Season,
    "subtitle" | "cocktailSectionTitle" | "digestifSectionTitle" | "digestifSectionSubtitle"
  >;
}) {
  const dinner = menu.cocktails.filter(
    (item) => !item.group || item.group === "dinner"
  );
  const digestif = menu.cocktails.filter((item) => item.group === "digestif");

  if (menu.cocktails.length === 0) return null;

  return (
    <section id="cocktails">
      <div className="text-center mb-12 md:mb-14">
        <p className="label-caps text-forest/60 mb-3">01</p>
        <h2 className="font-display text-2xl md:text-[2rem] font-medium text-forest tracking-wide">
          {season?.cocktailSectionTitle ?? SECTION_LABELS.cocktails}
        </h2>
      </div>

      <div className="grid gap-20 md:gap-28 max-w-4xl mx-auto">
        {dinner.map((item, index) => (
          <CocktailCard key={item.id} item={item} index={index} />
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

export function MenuDisplay({
  menu,
  season,
}: {
  menu: MenuSection;
  season?: Pick<
    Season,
    "subtitle" | "cocktailSectionTitle" | "digestifSectionTitle" | "digestifSectionSubtitle"
  >;
}) {
  let sectionIndex = 0;

  return (
    <div className="space-y-20 md:space-y-28">
      {SECTION_ORDER.map((key) => {
        if (key === "cocktails") {
          if (menu.cocktails.length === 0) return null;
          sectionIndex += 1;
          return <CocktailSection key={key} menu={menu} season={season} />;
        }

        const items = menu[key];
        if (items.length === 0) return null;
        sectionIndex += 1;

        return (
          <section key={key} id={key}>
            {sectionIndex > 1 && <BotanicalDivider />}
            <div className="text-center mb-12 md:mb-14">
              <p className="label-caps text-forest/60 mb-3">
                {String(sectionIndex).padStart(2, "0")}
              </p>
              <h2 className="font-display text-2xl md:text-[2rem] font-medium text-forest tracking-wide">
                {SECTION_LABELS[key]}
              </h2>
            </div>

            <div className="grid gap-14 md:gap-16 max-w-2xl mx-auto">
              {items.map((item) => (
                <MenuItemCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
