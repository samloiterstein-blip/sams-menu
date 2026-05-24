"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  archiveSeason,
  createSeason,
  deleteSeason,
  duplicateSeason,
  publishSeason,
} from "@/lib/actions";
import type { Season, SeasonName } from "@/lib/types";
import { SEASON_LABELS } from "@/lib/types";

export function AdminDashboard({ seasons }: { seasons: Season[] }) {
  const router = useRouter();
  const [showCreate, setShowCreate] = useState(false);
  const [loading, setLoading] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  async function handleCreate(formData: FormData) {
    setLoading("create");
    setMessage(null);
    const result = await createSeason({
      title: formData.get("title") as string,
      subtitle: formData.get("subtitle") as string,
      year: Number(formData.get("year")),
      season: formData.get("season") as SeasonName,
    });
    if (result.ok && result.slug) {
      setShowCreate(false);
      router.push(`/admin/editor?season=${result.slug}`);
    } else {
      setMessage({ type: "err", text: result.error ?? "Failed to create season." });
    }
    setLoading(null);
  }

  async function handleAction(
    action: "publish" | "archive" | "duplicate" | "delete",
    slug: string
  ) {
    if (action === "delete" && !confirm("Delete this season permanently?")) return;
    setLoading(`${action}-${slug}`);
    setMessage(null);

    let result;
    switch (action) {
      case "publish":
        result = await publishSeason(slug);
        break;
      case "archive":
        result = await archiveSeason(slug);
        break;
      case "duplicate":
        result = await duplicateSeason(slug);
        if (result.ok && result.slug) {
          router.push(`/admin/editor?season=${result.slug}`);
        }
        break;
      case "delete":
        result = await deleteSeason(slug);
        break;
    }

    if (result && !result.ok) {
      setMessage({ type: "err", text: result.error ?? "Action failed." });
    } else if (action !== "duplicate") {
      setMessage({ type: "ok", text: "Updated successfully." });
      router.refresh();
    }
    setLoading(null);
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <p className="text-ink-muted text-sm">{seasons.length} season(s)</p>
        <button
          onClick={() => setShowCreate(!showCreate)}
          className="admin-btn admin-btn-primary"
        >
          {showCreate ? "Cancel" : "+ New Season"}
        </button>
      </div>

      {message && (
        <p
          className={`text-sm px-4 py-3 border ${
            message.type === "ok"
              ? "border-sage/40 bg-sage/10 text-forest"
              : "border-red-200 bg-red-50 text-red-800"
          }`}
        >
          {message.text}
        </p>
      )}

      {showCreate && (
        <form
          action={handleCreate}
          className="border border-blush bg-cream/60 p-6 space-y-4"
        >
          <h2 className="font-display text-xl text-forest">Create New Season</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="label-caps text-ink-muted block mb-1.5">Title</label>
              <input name="title" required className="admin-input" placeholder="Spring Menu" />
            </div>
            <div>
              <label className="label-caps text-ink-muted block mb-1.5">Subtitle</label>
              <input name="subtitle" className="admin-input" placeholder="Awakening on the coast" />
            </div>
            <div>
              <label className="label-caps text-ink-muted block mb-1.5">Year</label>
              <input
                name="year"
                type="number"
                required
                defaultValue={new Date().getFullYear()}
                className="admin-input"
              />
            </div>
            <div>
              <label className="label-caps text-ink-muted block mb-1.5">Season</label>
              <select name="season" required className="admin-input">
                {(Object.keys(SEASON_LABELS) as SeasonName[]).map((s) => (
                  <option key={s} value={s}>
                    {SEASON_LABELS[s]}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <button
            type="submit"
            disabled={loading === "create"}
            className="admin-btn admin-btn-primary disabled:opacity-50"
          >
            {loading === "create" ? "Creating…" : "Create Season"}
          </button>
        </form>
      )}

      <ul className="space-y-4">
        {seasons.map((season) => (
          <li
            key={season.id}
            className="border border-blush bg-cream/40 px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-3 mb-1">
                <p className="label-caps text-gold">
                  {SEASON_LABELS[season.season]} {season.year}
                </p>
                {season.published && !season.archived && (
                  <span className="label-caps text-[0.6rem] text-forest bg-sage/20 px-2 py-0.5">
                    Live
                  </span>
                )}
                {season.archived && (
                  <span className="label-caps text-[0.6rem] text-ink-muted bg-blush/50 px-2 py-0.5">
                    Archived
                  </span>
                )}
                {!season.published && (
                  <span className="label-caps text-[0.6rem] text-ink-muted bg-blush/30 px-2 py-0.5">
                    Draft
                  </span>
                )}
              </div>
              <h3 className="font-display text-xl text-forest">{season.title}</h3>
              {season.subtitle && (
                <p className="text-sm text-ink-muted italic mt-0.5">{season.subtitle}</p>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <Link
                href={`/admin/editor?season=${season.slug}`}
                className="admin-btn admin-btn-secondary text-xs"
              >
                Edit Menu
              </Link>
              {!season.published && (
                <button
                  onClick={() => handleAction("publish", season.slug)}
                  disabled={!!loading}
                  className="admin-btn admin-btn-primary text-xs disabled:opacity-50"
                >
                  Publish
                </button>
              )}
              {season.published && !season.archived && (
                <button
                  onClick={() => handleAction("archive", season.slug)}
                  disabled={!!loading}
                  className="admin-btn admin-btn-secondary text-xs disabled:opacity-50"
                >
                  Archive
                </button>
              )}
              <button
                onClick={() => handleAction("duplicate", season.slug)}
                disabled={!!loading}
                className="admin-btn admin-btn-secondary text-xs disabled:opacity-50"
              >
                Duplicate
              </button>
              <button
                onClick={() => handleAction("delete", season.slug)}
                disabled={!!loading}
                className="admin-btn admin-btn-danger text-xs disabled:opacity-50"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
