import Image from "next/image";
import type { CocktailItem } from "@/lib/types";

export function CocktailCard({
  item,
  index,
}: {
  item: CocktailItem;
  index: number;
}) {
  const imageRight = index % 2 === 1;

  return (
    <article className="cocktail-card group">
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
          <header>
            <h3 className="menu-item-name text-forest">
              {item.number && (
                <span className="label-caps text-forest/70 text-[0.6875rem] mr-2">
                  {item.number}
                </span>
              )}
              {item.number ? "— " : ""}
              {item.name}
            </h3>
            {item.profile && (
              <p className="mt-2 label-caps text-[0.625rem] text-ink-muted/80 tracking-[0.18em]">
                {item.profile}
              </p>
            )}
          </header>

          {item.ingredients.length > 0 && (
            <ul className="mt-5 space-y-1">
              {item.ingredients.map((ingredient) => (
                <li
                  key={ingredient}
                  className="text-[0.9375rem] leading-relaxed text-ink-muted"
                >
                  {ingredient}
                </li>
              ))}
            </ul>
          )}

          {item.preparation && (
            <p className="mt-4 text-sm italic text-ink-muted/90">{item.preparation}</p>
          )}

          {item.description && (
            <p className="mt-4 text-[0.9375rem] leading-[1.75] text-ink-muted">
              {item.description}
            </p>
          )}

          {item.winePairing && (
            <p className="mt-5 pt-4 border-t border-blush/50">
              <span className="label-caps text-[0.625rem] text-forest/70 block mb-1">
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
