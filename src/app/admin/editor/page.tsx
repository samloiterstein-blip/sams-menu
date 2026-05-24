import Link from "next/link";
import { MenuEditorClient } from "@/components/admin/menu-editor";
import { readMenuData } from "@/lib/data";

export const metadata = {
  title: "Menu Editor",
};

export default async function AdminEditorPage() {
  const data = await readMenuData();

  return (
    <div className="mx-auto max-w-4xl px-6 py-12 md:px-8 md:py-16">
      <div className="flex items-start justify-between gap-4 mb-6">
        <p className="label-caps text-gold">Menu Editor</p>
        <Link
          href="/"
          className="label-caps text-ink-muted hover:text-forest transition-colors text-sm"
        >
          View Site →
        </Link>
      </div>
      <MenuEditorClient seasons={data.seasons} />
    </div>
  );
}
