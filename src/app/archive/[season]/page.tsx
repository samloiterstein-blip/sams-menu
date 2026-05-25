import { notFound } from "next/navigation";
import { MenuDisplay } from "@/components/menu-display";
import { MenuHero } from "@/components/menu-hero";
import { MenuSectionNav } from "@/components/menu-section-nav";
import { getSeasonBySlug } from "@/lib/data";

interface ArchiveSeasonPageProps {
  params: Promise<{ season: string }>;
}

export async function generateMetadata({ params }: ArchiveSeasonPageProps) {
  const { season: slug } = await params;
  const season = await getSeasonBySlug(slug);
  if (!season) return { title: "Season Not Found" };
  return { title: season.title };
}

export default async function ArchiveSeasonPage({ params }: ArchiveSeasonPageProps) {
  const { season: slug } = await params;
  const season = await getSeasonBySlug(slug);

  if (!season || !season.published) {
    notFound();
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
