export type DietaryTag =
  | "vegetarian"
  | "vegan"
  | "gluten-free"
  | "dairy-free"
  | "nut-free";

export type LegacyCourseSection = "firstCourse" | "secondCourse" | "thirdCourse";

export type DinnerSection =
  | "starters"
  | "mains"
  | "pasta"
  | "fish"
  | "vegetable"
  | "sides"
  | "desserts";

export type CourseSection = LegacyCourseSection | DinnerSection | "cocktails";

export interface MenuItem {
  id: string;
  number?: string;
  name: string;
  description: string;
  ingredients: string[];
  dietary: DietaryTag[];
  winePairing?: string;
  image?: string;
  note?: string;
}

export type CocktailGroup = "dinner" | "digestif";

export interface CocktailItem {
  id: string;
  number?: string;
  name: string;
  category?: string;
  profile?: string;
  description: string;
  ingredients: string[];
  preparation?: string;
  image?: string;
  winePairing?: string;
  group?: CocktailGroup;
}

export interface MenuSection {
  firstCourse: MenuItem[];
  secondCourse: MenuItem[];
  thirdCourse: MenuItem[];
  starters: MenuItem[];
  mains: MenuItem[];
  pasta: MenuItem[];
  fish: MenuItem[];
  vegetable: MenuItem[];
  sides: MenuItem[];
  desserts: MenuItem[];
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
  cocktailSectionSubtitle?: string;
  digestifSectionTitle?: string;
  digestifSectionSubtitle?: string;
  sectionSubtitles?: Partial<Record<DinnerSection, string>>;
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
  starters: "Starters / Aperitivo",
  mains: "Mains",
  pasta: "Pasta",
  fish: "Fish & Lighter Offerings",
  vegetable: "Vegetable & Vegetarian",
  sides: "Sides",
  desserts: "Desserts",
  cocktails: "Cocktails",
};

export const SECTION_ORDER: CourseSection[] = [
  "cocktails",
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

/** Public menu navigation — consolidated for the site header jump links. */
export type NavGroupId = "cocktails" | "starters" | "mains" | "sides" | "desserts";

export interface NavGroup {
  id: NavGroupId;
  label: string;
  sections: CourseSection[];
}

export const NAV_GROUPS: NavGroup[] = [
  { id: "cocktails", label: "Cocktails", sections: ["cocktails"] },
  { id: "starters", label: "Starters", sections: ["starters"] },
  {
    id: "mains",
    label: "Mains",
    sections: ["mains", "pasta", "fish", "vegetable", "firstCourse", "secondCourse", "thirdCourse"],
  },
  { id: "sides", label: "Sides", sections: ["sides"] },
  { id: "desserts", label: "Desserts", sections: ["desserts"] },
];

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
  starters: [],
  mains: [],
  pasta: [],
  fish: [],
  vegetable: [],
  sides: [],
  desserts: [],
  cocktails: [],
};
