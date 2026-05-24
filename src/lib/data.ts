import { promises as fs } from "fs";
import path from "path";
import type { MenuData, Season } from "./types";

const DATA_PATH = path.join(process.cwd(), "data", "menus.json");

export async function readMenuData(): Promise<MenuData> {
  const raw = await fs.readFile(DATA_PATH, "utf-8");
  return JSON.parse(raw) as MenuData;
}

export async function writeMenuData(data: MenuData): Promise<void> {
  await fs.writeFile(DATA_PATH, JSON.stringify(data, null, 2), "utf-8");
}

export async function getCurrentSeason(): Promise<Season | null> {
  const data = await readMenuData();
  return (
    data.seasons.find((s) => s.published && !s.archived) ??
    data.seasons.find((s) => !s.archived) ??
    null
  );
}

export async function getSeasonBySlug(slug: string): Promise<Season | null> {
  const data = await readMenuData();
  return data.seasons.find((s) => s.slug === slug) ?? null;
}

export async function getArchivedSeasons(): Promise<Season[]> {
  const data = await readMenuData();
  return data.seasons
    .filter((s) => s.archived || (s.published && !s.archived))
    .sort((a, b) => {
      if (a.year !== b.year) return b.year - a.year;
      const order = { spring: 0, summer: 1, autumn: 2, winter: 3 };
      return order[b.season] - order[a.season];
    });
}

export async function getPublishedArchiveSeasons(): Promise<Season[]> {
  const data = await readMenuData();
  return data.seasons
    .filter((s) => s.published)
    .sort((a, b) => {
      if (a.year !== b.year) return b.year - a.year;
      const order = { spring: 0, summer: 1, autumn: 2, winter: 3 };
      return order[b.season] - order[a.season];
    });
}

import { generateId, slugify } from "./utils";
