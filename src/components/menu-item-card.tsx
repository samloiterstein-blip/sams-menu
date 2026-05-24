import Image from "next/image";
import type { MenuItem } from "@/lib/types";
import { DietaryBadges } from "./dietary-badge";

export function MenuItemCard({ item }: { item: MenuItem }) {
  return (
    <article className="group">
      <div className="flex flex-col gap-2">
        <h3 className="menu-item-name text-forest group-hover:text-forest-light transition-colors">
          {item.name}
        </h3>
        <p className="text-[0.9375rem] leading-relaxed text-ink-muted italic">
          {item.description}
        </p>
      </div>

      {item.ingredients.length > 0 && (
        <p className="mt-4 text-sm text-ink-muted/80 leading-relaxed">
          <span className="label-caps text-[0.625rem] text-gold mr-2">Ingredients</span>
          {item.ingredients.join(" · ")}
        </p>
      )}

      <DietaryBadges tags={item.dietary} />

      {item.winePairing && (
        <p className="mt-4 text-sm text-ink-muted/70 border-l-2 border-gold/40 pl-3">
          <span className="label-caps text-[0.625rem] text-gold block mb-1">
            Wine Pairing
          </span>
          {item.winePairing}
        </p>
      )}
    </article>
  );
}
