import Image from "next/image";
import type { MenuItem } from "@/lib/types";
import { DietaryBadges } from "./dietary-badge";

export function MenuItemCard({
  item,
  index = 0,
}: {
  item: MenuItem;
  index?: number;
}) {
  const imageRight = index % 2 === 1;

  return (
    <article className="group">
      <div className="grid gap-8 md:grid-cols-2 md:gap-12 md:items-center">
        {item.image && (
          <figure
            className={`relative aspect-[3/4] w-full overflow-hidden bg-parchment-dark ${
              imageRight ? "md:order-2" : "md:order-1"
            }`}
          >
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 420px"
            />
          </figure>
        )}

        <div className={item.image ? (imageRight ? "md:order-1" : "md:order-2") : ""}>
          <h3 className="menu-item-name text-forest group-hover:text-forest-light transition-colors">
            {item.number && (
              <span className="label-caps text-forest/70 text-[0.6875rem] mr-2">
                {item.number}
              </span>
            )}
            {item.number ? "— " : ""}
            {item.name}
          </h3>

          {item.ingredients.length > 0 && (
            <p className="mt-3 text-sm text-ink-muted/90 leading-relaxed">
              {item.ingredients.join(" · ")}
            </p>
          )}

          <p className="mt-4 text-[0.9375rem] leading-[1.75] text-ink-muted">
            {item.description}
          </p>

          {item.note && (
            <p className="mt-3 text-sm italic text-ink-muted/80">{item.note}</p>
          )}

          <DietaryBadges tags={item.dietary} />

          {item.winePairing && (
            <p className="mt-4 text-sm text-ink-muted/70 border-l-2 border-gold/40 pl-3">
              <span className="label-caps text-[0.625rem] text-gold block mb-1">
                Pairs With
              </span>
              {item.winePairing}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
