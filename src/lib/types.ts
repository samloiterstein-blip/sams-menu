export type DietaryTag =
  | "vegetarian"
  | "vegan"
  | "gluten-free"
  | "dairy-free"
  | "nut-free";

export type CourseSection =
  | "firstCourse"
  | "secondCourse"
  | "thirdCourse"
  | "cocktails";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  ingredients: string[];
  dietary: DietaryTag[];
  winePairing?: string;
}

export type CocktailGroup = "dinner" | "digestif";

export interface CocktailItem {
  id: string;
  number?: string;
  name: string;
  profile?: string;
  description: string;
  ingredients: string[];
  preparation?: string;
  image?: string;
  group?: CocktailGroup;
}

export interface MenuSection {
  firstCourse: MenuItem[];
  secondCourse: MenuItem[];
  thirdCourse: MenuItem[];
  cocktails: CocktailItem[];
}

export type SeasonName = "spring" | "summer" | "autumn" | "winter";

export interface Season {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  year: number;
  season: SeasonName;
  published: boolean;
  archived: boolean;
  heroImage?: string;
  heroCaption?: string;
  cocktailSectionTitle?: string;
  digestifSectionTitle?: string;
  digestifSectionSubtitle?: string;
  menu: MenuSection;
  createdAt: string;
  updatedAt: string;
}

export interface MenuData {
  restaurantName: string;
  tagline: string;
  about: {
    headline: string;
    paragraphs: string[];
    philosophy: string[];
  };
  seasons: Season[];
}

export const SECTION_LABELS: Record<CourseSection, string> = {
  firstCourse: "First Course",
  secondCourse: "Second Course",
  thirdCourse: "Third Course",
  cocktails: "Cocktails",
};

export const DIETARY_LABELS: Record<DietaryTag, string> = {
  vegetarian: "Vegetarian",
  vegan: "Vegan",
  "gluten-free": "Gluten Free",
  "dairy-free": "Dairy Free",
  "nut-free": "Nut Free",
};

export const SEASON_LABELS: Record<SeasonName, string> = {
  spring: "Spring",
  summer: "Summer",
  autumn: "Autumn",
  winter: "Winter",
};

export const EMPTY_MENU: MenuSection = {
  firstCourse: [],
  secondCourse: [],
  thirdCourse: [],
  cocktails: [],
};
