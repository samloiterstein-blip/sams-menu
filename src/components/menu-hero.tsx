import type { Season } from "@/lib/types";
import { SEASON_LABELS } from "@/lib/types";

export function MenuHero({ season }: { season: Season }) {
  return (
    <section className="border-b border-blush/50 bg-cream">
      <div className="mx-auto max-w-5xl px-6 py-16 md:px-8 md:py-24 text-center">
        <p className="label-caps text-forest/60 mb-4">
          {SEASON_LABELS[season.season]} {season.year}
        </p>
        <h1 className="font-display text-4xl md:text-5xl lg:text-[3.25rem] font-medium text-forest tracking-wide leading-tight">
          {season.title}
        </h1>
        {season.subtitle && (
          <p className="mt-6 text-lg md:text-xl text-ink-muted italic font-body max-w-2xl mx-auto leading-relaxed">
            {season.subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
