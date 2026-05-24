import Link from "next/link";
import { AdminGate } from "@/components/admin/admin-gate";
import { readMenuData } from "@/lib/data";

export const metadata = {
  title: "Admin",
};

export default async function AdminPage() {
  const data = await readMenuData();

  return (
    <div className="mx-auto max-w-4xl px-6 py-12 md:px-8 md:py-16">
      <div className="flex items-start justify-between gap-4 mb-10 flex-wrap">
        <div>
          <p className="label-caps text-gold mb-2">Administration</p>
          <h1 className="font-display text-3xl md:text-4xl text-forest">Sam&apos;s Menu</h1>
          <p className="text-ink-muted text-sm mt-2">
            Manage seasons, publish menus, and edit courses.
          </p>
        </div>
        <Link
          href="/"
          className="label-caps text-ink-muted hover:text-forest transition-colors text-sm"
        >
          ← View Site
        </Link>
      </div>

      <AdminGate seasons={data.seasons} />
    </div>
  );
}
