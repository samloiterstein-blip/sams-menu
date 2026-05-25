"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { AdminLogin } from "@/components/admin/admin-login";
import {
  saveMenuSection,
  updateSeason,
  uploadHeroImage,
} from "@/lib/actions";
import type {
  CocktailItem,
  CourseSection,
  DietaryTag,
  MenuItem,
  MenuSection,
  Season,
} from "@/lib/types";
import {
  DIETARY_LABELS,
  EMPTY_MENU,
  SECTION_LABELS,
  SEASON_LABELS,
} from "@/lib/types";
import { generateId } from "@/lib/utils";

function MenuEditorInner({ season }: { season: Season }) {
  const router = useRouter();
  const [menu, setMenu] = useState<MenuSection>({
    ...EMPTY_MENU,
    ...season.menu,
    cocktails: season.menu.cocktails ?? [],
  });
  const [meta, setMeta] = useState({
    title: season.title,
    subtitle: season.subtitle,
    heroImage: season.heroImage ?? "",
    heroCaption: season.heroCaption ?? "",
  });
  const [activeSection, setActiveSection] = useState<CourseSection>("mains");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  async function handleSaveMeta() {
    setSaving(true);
    setMessage(null);
    const result = await updateSeason(season.slug, meta);
    setMessage(
      result.ok
        ? { type: "ok", text: "Season details saved." }
        : { type: "err", text: result.error ?? "Save failed." }
    );
    setSaving(false);
    router.refresh();
  }

  async function handleSaveMenu() {
    setSaving(true);
    setMessage(null);
    const result = await saveMenuSection(season.slug, menu);
    setMessage(
      result.ok
        ? { type: "ok", text: "Menu saved." }
        : { type: "err", text: result.error ?? "Save failed." }
    );
    setSaving(false);
    router.refresh();
  }

  async function handleHeroUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    setSaving(true);
    const result = await uploadHeroImage(formData);
    if (result.ok && result.url) {
      setMeta((m) => ({ ...m, heroImage: result.url! }));
      await updateSeason(season.slug, { heroImage: result.url });
      setMessage({ type: "ok", text: "Hero image uploaded." });
      router.refresh();
    } else {
      setMessage({ type: "err", text: result.error ?? "Upload failed." });
    }
    setSaving(false);
  }

  function updateMenuItem(
    section: Exclude<CourseSection, "cocktails">,
    id: string,
    field: keyof MenuItem,
    value: string | string[] | DietaryTag[]
  ) {
    setMenu((prev) => ({
      ...prev,
      [section]: prev[section].map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  }

  function updateCocktail(id: string, field: keyof CocktailItem, value: string | string[]) {
    setMenu((prev) => ({
      ...prev,
      cocktails: prev.cocktails.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  }

  function addMenuItem(section: Exclude<CourseSection, "cocktails">) {
    const item: MenuItem = {
      id: generateId(),
      name: "",
      description: "",
      ingredients: [],
      dietary: [],
      winePairing: "",
    };
    setMenu((prev) => ({ ...prev, [section]: [...prev[section], item] }));
  }

  function addCocktail() {
    const item: CocktailItem = {
      id: generateId(),
      name: "",
      description: "",
      ingredients: [],
      group: "dinner",
    };
    setMenu((prev) => ({ ...prev, cocktails: [...prev.cocktails, item] }));
  }

  function removeItem(section: CourseSection, id: string) {
    setMenu((prev) => ({
      ...prev,
      [section]: prev[section].filter((item) => item.id !== id),
    }));
  }

  function parseList(value: string): string[] {
    return value
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }

  const foodSections: Array<Exclude<CourseSection, "cocktails">> = [
    "starters",
    "mains",
    "pasta",
    "fish",
    "vegetable",
    "sides",
    "desserts",
    "firstCourse",
    "secondCourse",
    "thirdCourse",
  ];

  return (
    <div className="space-y-10">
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

      <section className="border border-blush bg-cream/40 p-6 space-y-4">
        <h2 className="font-display text-xl text-forest">Season Details</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="label-caps text-ink-muted block mb-1.5">Title</label>
            <input
              value={meta.title}
              onChange={(e) => setMeta({ ...meta, title: e.target.value })}
              className="admin-input"
            />
          </div>
          <div>
            <label className="label-caps text-ink-muted block mb-1.5">Subtitle</label>
            <input
              value={meta.subtitle}
              onChange={(e) => setMeta({ ...meta, subtitle: e.target.value })}
              className="admin-input"
            />
          </div>
          <div>
            <label className="label-caps text-ink-muted block mb-1.5">Hero Caption</label>
            <input
              value={meta.heroCaption}
              onChange={(e) => setMeta({ ...meta, heroCaption: e.target.value })}
              className="admin-input"
            />
          </div>
          <div>
            <label className="label-caps text-ink-muted block mb-1.5">Hero Image</label>
            <input type="file" accept="image/*" onChange={handleHeroUpload} className="text-sm" />
            {meta.heroImage && (
              <div className="relative mt-2 aspect-[21/9] w-full max-w-md overflow-hidden">
                <Image
                  src={meta.heroImage}
                  alt="Hero preview"
                  fill
                  className="object-cover"
                />
              </div>
            )}
          </div>
        </div>
        <button
          onClick={handleSaveMeta}
          disabled={saving}
          className="admin-btn admin-btn-secondary disabled:opacity-50"
        >
          Save Details
        </button>
      </section>

      <section>
        <div className="flex flex-wrap gap-2 mb-6 border-b border-blush pb-4">
          {[...foodSections, "cocktails" as const].map((key) => (
            <button
              key={key}
              onClick={() => setActiveSection(key)}
              className={`label-caps px-4 py-2 transition-colors ${
                activeSection === key
                  ? "bg-forest text-cream"
                  : "text-ink-muted hover:text-forest"
              }`}
            >
              {SECTION_LABELS[key]}
            </button>
          ))}
        </div>

        {foodSections.includes(activeSection as typeof foodSections[number]) && (
          <div className="space-y-6">
            {(menu[activeSection as typeof foodSections[number]] as MenuItem[]).map(
              (item) => (
                <div
                  key={item.id}
                  className="border border-blush bg-cream/30 p-5 space-y-3"
                >
                  <div className="flex justify-between items-start gap-4">
                    <p className="label-caps text-gold">Menu Item</p>
                    <button
                      onClick={() => removeItem(activeSection, item.id)}
                      className="text-xs text-red-700 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      value={item.number ?? ""}
                      onChange={(e) =>
                        updateMenuItem(
                          activeSection as typeof foodSections[number],
                          item.id,
                          "number",
                          e.target.value
                        )
                      }
                      placeholder="Number (01)"
                      className="admin-input"
                    />
                    <input
                      value={item.name}
                      onChange={(e) =>
                        updateMenuItem(
                          activeSection as typeof foodSections[number],
                          item.id,
                          "name",
                          e.target.value
                        )
                      }
                      placeholder="Dish name"
                      className="admin-input"
                    />
                  </div>
                  <textarea
                    value={item.description}
                    onChange={(e) =>
                      updateMenuItem(
                        activeSection as typeof foodSections[number],
                        item.id,
                        "description",
                        e.target.value
                      )
                    }
                    placeholder="Description"
                    rows={2}
                    className="admin-input resize-y"
                  />
                  <input
                    value={item.ingredients.join(", ")}
                    onChange={(e) =>
                      updateMenuItem(
                        activeSection as typeof foodSections[number],
                        item.id,
                        "ingredients",
                        parseList(e.target.value)
                      )
                    }
                    placeholder="Ingredients (comma-separated)"
                    className="admin-input"
                  />
                  <input
                    value={item.image ?? ""}
                    onChange={(e) =>
                      updateMenuItem(
                        activeSection as typeof foodSections[number],
                        item.id,
                        "image",
                        e.target.value
                      )
                    }
                    placeholder="Image URL"
                    className="admin-input"
                  />
                  <input
                    value={item.note ?? ""}
                    onChange={(e) =>
                      updateMenuItem(
                        activeSection as typeof foodSections[number],
                        item.id,
                        "note",
                        e.target.value
                      )
                    }
                    placeholder="Note (optional supplement, etc.)"
                    className="admin-input"
                  />
                  <input
                    value={item.winePairing ?? ""}
                    onChange={(e) =>
                      updateMenuItem(
                        activeSection as typeof foodSections[number],
                        item.id,
                        "winePairing",
                        e.target.value
                      )
                    }
                    placeholder="Wine pairing (optional)"
                    className="admin-input"
                  />
                  <div className="flex flex-wrap gap-3">
                    {(Object.keys(DIETARY_LABELS) as DietaryTag[]).map((tag) => (
                      <label key={tag} className="flex items-center gap-1.5 text-sm">
                        <input
                          type="checkbox"
                          checked={item.dietary.includes(tag)}
                          onChange={(e) => {
                            const next = e.target.checked
                              ? [...item.dietary, tag]
                              : item.dietary.filter((t) => t !== tag);
                            updateMenuItem(
                              activeSection as typeof foodSections[number],
                              item.id,
                              "dietary",
                              next
                            );
                          }}
                        />
                        {DIETARY_LABELS[tag]}
                      </label>
                    ))}
                  </div>
                </div>
              )
            )}
            <button
              onClick={() =>
                addMenuItem(activeSection as typeof foodSections[number])
              }
              className="admin-btn admin-btn-secondary"
            >
              + Add {SECTION_LABELS[activeSection]} Item
            </button>
          </div>
        )}

        {activeSection === "cocktails" && (
          <div className="space-y-6">
            {menu.cocktails.map((item) => (
              <div key={item.id} className="border border-blush bg-cream/30 p-5 space-y-3">
                <div className="flex justify-between items-start gap-4">
                  <p className="label-caps text-gold">Cocktail</p>
                  <button
                    onClick={() => removeItem("cocktails", item.id)}
                    className="text-xs text-red-700 hover:underline"
                  >
                    Remove
                  </button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    value={item.number ?? ""}
                    onChange={(e) => updateCocktail(item.id, "number", e.target.value)}
                    placeholder="Number (01)"
                    className="admin-input"
                  />
                  <select
                    value={item.group ?? "dinner"}
                    onChange={(e) =>
                      updateCocktail(item.id, "group", e.target.value)
                    }
                    className="admin-input"
                  >
                    <option value="dinner">Dinner Cocktails</option>
                    <option value="digestif">After Dinner</option>
                  </select>
                </div>
                <input
                  value={item.name}
                  onChange={(e) => updateCocktail(item.id, "name", e.target.value)}
                  placeholder="Cocktail name"
                  className="admin-input"
                />
                <input
                  value={item.category ?? ""}
                  onChange={(e) => updateCocktail(item.id, "category", e.target.value)}
                  placeholder="Category (Martini Service, Spirit Forward, etc.)"
                  className="admin-input"
                />
                <input
                  value={item.profile ?? ""}
                  onChange={(e) => updateCocktail(item.id, "profile", e.target.value)}
                  placeholder="Profile (optional — Bright · Herbal · Mineral)"
                  className="admin-input"
                />
                <input
                  value={item.ingredients.join(", ")}
                  onChange={(e) =>
                    updateCocktail(item.id, "ingredients", parseList(e.target.value))
                  }
                  placeholder="Ingredients (comma-separated)"
                  className="admin-input"
                />
                <input
                  value={item.preparation ?? ""}
                  onChange={(e) => updateCocktail(item.id, "preparation", e.target.value)}
                  placeholder="Preparation (Stirred, served up.)"
                  className="admin-input"
                />
                <textarea
                  value={item.description}
                  onChange={(e) => updateCocktail(item.id, "description", e.target.value)}
                  placeholder="Description"
                  rows={2}
                  className="admin-input resize-y"
                />
                <input
                  value={item.winePairing ?? ""}
                  onChange={(e) => updateCocktail(item.id, "winePairing", e.target.value)}
                  placeholder="Pairs with (East Coast oysters, duck breast, etc.)"
                  className="admin-input"
                />
                <input
                  value={item.image ?? ""}
                  onChange={(e) => updateCocktail(item.id, "image", e.target.value)}
                  placeholder="Image URL or path (/menu/spring-2026/ck-1.jpg)"
                  className="admin-input"
                />
              </div>
            ))}
            <button onClick={addCocktail} className="admin-btn admin-btn-secondary">
              + Add Cocktail
            </button>
          </div>
        )}
      </section>

      <div className="flex gap-3 pt-4 border-t border-blush">
        <button
          onClick={handleSaveMenu}
          disabled={saving}
          className="admin-btn admin-btn-primary disabled:opacity-50"
        >
          {saving ? "Saving…" : "Save Menu"}
        </button>
        <Link
          href={`/archive/${season.slug}`}
          target="_blank"
          className="admin-btn admin-btn-secondary"
        >
          Preview
        </Link>
      </div>
    </div>
  );
}

function EditorContent({ seasons }: { seasons: Season[] }) {
  const searchParams = useSearchParams();
  const slug = searchParams.get("season");
  const season = seasons.find((s) => s.slug === slug);

  if (!slug || !season) {
    return (
      <div className="text-center py-12">
        <p className="text-ink-muted mb-4">Select a season to edit.</p>
        <Link href="/admin" className="admin-btn admin-btn-secondary">
          ← Back to Admin
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="mb-8">
        <Link
          href="/admin"
          className="label-caps text-ink-muted hover:text-forest text-sm"
        >
          ← All Seasons
        </Link>
        <h1 className="font-display text-2xl md:text-3xl text-forest mt-3">
          {season.title}
        </h1>
        <p className="label-caps text-gold mt-1">
          {SEASON_LABELS[season.season]} {season.year}
        </p>
      </div>
      <MenuEditorInner season={season} />
    </>
  );
}

function EditorGate({ seasons }: { seasons: Season[] }) {
  const [authed, setAuthed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setAuthed(sessionStorage.getItem("menu-suite-admin") === "1");
    setReady(true);
  }, []);

  if (!ready) {
    return <div className="text-center py-12 text-ink-muted italic">Loading…</div>;
  }

  if (!authed) {
    return <AdminLogin onSuccess={() => setAuthed(true)} />;
  }

  return <EditorContent seasons={seasons} />;
}

export function MenuEditorClient({ seasons }: { seasons: Season[] }) {
  return (
    <Suspense fallback={<div className="text-center py-12 italic">Loading editor…</div>}>
      <EditorGate seasons={seasons} />
    </Suspense>
  );
}
