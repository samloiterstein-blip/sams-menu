import Link from "next/link";
import { BotanicalDivider } from "@/components/botanical-divider";
import { getPublishedArchiveSeasons } from "@/lib/data";
import { SEASON_LABELS } from "@/lib/types";

export const metadata = {
  title: "Archive",
};

export default async function ArchivePage() {
  const seasons = await getPublishedArchiveSeasons();

  return (
    <div className="mx-auto max-w-5xl px-6 py-16 md:px-8 md:py-24">
      <div className="text-center mb-14">
        <p className="label-caps text-gold mb-3">Past Seasons</p>
        <h1 className="font-display text-4xl md:text-5xl font-medium text-forest tracking-wide">
          Menu Archive
        </h1>
        <p className="mt-4 text-ink-muted italic max-w-lg mx-auto">
          Each season preserved — a record of what was served, when the coast turned,
          and the table was set.
        </p>
      </div>

      <BotanicalDivider />

      {seasons.length === 0 ? (
        <p className="text-center text-ink-muted py-12">No archived menus yet.</p>
      ) : (
        <ul className="grid gap-6 md:gap-8 max-w-2xl mx-auto">
          {seasons.map((season, idx) => (
            <li key={season.id}>
              <Link
                href={`/archive/${season.slug}`}
                className="group block border border-blush/80 bg-cream/50 px-8 py-7 hover:border-gold/50 hover:bg-cream transition-all"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <p className="label-caps text-gold mb-2">
                      {SEASON_LABELS[season.season]} {season.year}
                      {season.archived && (
                        <span className="ml-2 text-ink-muted/50">· Archived</span>
                      )}
                      {!season.archived && idx === 0 && (
                        <span className="ml-2 text-forest">· Current</span>
                      )}
                    </p>
                    <h2 className="font-display text-2xl text-forest group-hover:text-forest-light transition-colors">
                      {season.title}
                    </h2>
                    {season.subtitle && (
                      <p className="mt-1 text-ink-muted italic text-sm">{season.subtitle}</p>
                    )}
                  </div>
                  <span className="label-caps text-ink-muted/40 group-hover:text-gold transition-colors shrink-0">
                    View →
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
