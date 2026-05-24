import { readMenuData } from "@/lib/data";

export async function SiteFooter() {
  const data = await readMenuData();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-blush/60 bg-parchment-dark/40 mt-auto">
      <div className="mx-auto max-w-5xl px-6 py-12 md:px-8">
        <div className="botanical-line mb-8 opacity-70" />
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="font-display text-xl text-forest">{data.restaurantName}</p>
          <p className="label-caps text-ink-muted/60">{data.tagline}</p>
          <p className="text-sm text-ink-muted/50 mt-4">
            © {year} {data.restaurantName}. All menus archived with care.
          </p>
        </div>
      </div>
    </footer>
  );
}
