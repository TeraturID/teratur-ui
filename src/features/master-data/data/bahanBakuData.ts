import type { IngredientCategory } from "@/shared/types/api";

export const CATEGORY_MAP_TO_UI: Record<string, string> = {
  dairy: "Susu & Olahan",
  coffee_bean: "Biji Kopi",
  syrup: "Sirup & Pemanis",
  packaging: "Kemasan",
  flavor_powder: "Bubuk Flavor",
};

export const CATEGORY_MAP_TO_API: Record<string, IngredientCategory> = {
  "Susu & Olahan": "dairy",
  "Biji Kopi": "coffee_bean",
  "Sirup & Pemanis": "syrup",
  Kemasan: "packaging",
  "Bubuk Flavor": "flavor_powder",
};
