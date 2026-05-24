"use server";

import { revalidatePath } from "next/cache";
import {
  readMenuData,
  writeMenuData,
} from "@/lib/data";
import { generateId, slugify } from "@/lib/utils";
import type {
  MenuSection,
  Season,
  SeasonName,
} from "@/lib/types";
import { EMPTY_MENU } from "@/lib/types";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "willow";

export async function verifyAdmin(password: string): Promise<boolean> {
  return password === ADMIN_PASSWORD;
}

export async function createSeason(input: {
  title: string;
  subtitle: string;
  year: number;
  season: SeasonName;
}): Promise<{ ok: boolean; slug?: string; error?: string }> {
  try {
    const data = await readMenuData();
    const slug = slugify(`${input.season}-${input.year}`);
    const exists = data.seasons.some((s) => s.slug === slug);
    if (exists) {
      return { ok: false, error: "A season with this slug already exists." };
    }

    const now = new Date().toISOString();
    const newSeason: Season = {
      id: generateId(),
      slug,
      title: input.title,
      subtitle: input.subtitle,
      year: input.year,
      season: input.season,
      published: false,
      archived: false,
      menu: structuredClone(EMPTY_MENU),
      createdAt: now,
      updatedAt: now,
    };

    data.seasons.unshift(newSeason);
    await writeMenuData(data);
    revalidateAll();
    return { ok: true, slug };
  } catch {
    return { ok: false, error: "Failed to create season." };
  }
}

export async function duplicateSeason(
  sourceSlug: string
): Promise<{ ok: boolean; slug?: string; error?: string }> {
  try {
    const data = await readMenuData();
    const source = data.seasons.find((s) => s.slug === sourceSlug);
    if (!source) return { ok: false, error: "Season not found." };

    const now = new Date().toISOString();
    const slug = `${source.slug}-copy-${Date.now().toString(36)}`;
    const copy: Season = {
      ...structuredClone(source),
      id: generateId(),
      slug,
      title: `${source.title} (Copy)`,
      published: false,
      archived: false,
      createdAt: now,
      updatedAt: now,
    };

    data.seasons.unshift(copy);
    await writeMenuData(data);
    revalidateAll();
    return { ok: true, slug };
  } catch {
    return { ok: false, error: "Failed to duplicate season." };
  }
}

export async function updateSeason(
  slug: string,
  updates: Partial<
    Pick<
      Season,
      | "title"
      | "subtitle"
      | "year"
      | "season"
      | "published"
      | "archived"
      | "heroImage"
      | "heroCaption"
      | "menu"
    >
  >
): Promise<{ ok: boolean; error?: string }> {
  try {
    const data = await readMenuData();
    const index = data.seasons.findIndex((s) => s.slug === slug);
    if (index === -1) return { ok: false, error: "Season not found." };

    data.seasons[index] = {
      ...data.seasons[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    await writeMenuData(data);
    revalidateAll();
    return { ok: true };
  } catch {
    return { ok: false, error: "Failed to update season." };
  }
}

export async function publishSeason(
  slug: string
): Promise<{ ok: boolean; error?: string }> {
  return updateSeason(slug, { published: true, archived: false });
}

export async function archiveSeason(
  slug: string
): Promise<{ ok: boolean; error?: string }> {
  return updateSeason(slug, { archived: true, published: true });
}

export async function deleteSeason(
  slug: string
): Promise<{ ok: boolean; error?: string }> {
  try {
    const data = await readMenuData();
    const before = data.seasons.length;
    data.seasons = data.seasons.filter((s) => s.slug !== slug);
    if (data.seasons.length === before) {
      return { ok: false, error: "Season not found." };
    }
    await writeMenuData(data);
    revalidateAll();
    return { ok: true };
  } catch {
    return { ok: false, error: "Failed to delete season." };
  }
}

export async function saveMenuSection(
  slug: string,
  menu: MenuSection
): Promise<{ ok: boolean; error?: string }> {
  return updateSeason(slug, { menu });
}

export async function uploadHeroImage(
  formData: FormData
): Promise<{ ok: boolean; url?: string; error?: string }> {
  try {
    const file = formData.get("file") as File | null;
    if (!file || file.size === 0) {
      return { ok: false, error: "No file provided." };
    }

    const allowed = ["image/jpeg", "image/png", "image/webp"];
    if (!allowed.includes(file.type)) {
      return { ok: false, error: "Only JPEG, PNG, and WebP images are allowed." };
    }

    const { writeFile, mkdir } = await import("fs/promises");
    const path = await import("path");
    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadsDir, { recursive: true });

    const ext = file.name.split(".").pop() ?? "jpg";
    const filename = `hero-${Date.now()}.${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(path.join(uploadsDir, filename), buffer);

    return { ok: true, url: `/uploads/${filename}` };
  } catch {
    return { ok: false, error: "Failed to upload image." };
  }
}

function revalidateAll() {
  revalidatePath("/");
  revalidatePath("/archive");
  revalidatePath("/about");
  revalidatePath("/admin");
  revalidatePath("/admin/editor");
}
