export interface Recipe {
  kopi?: number;
  susu?: number;
  matcha?: number;
}

export interface StockState {
  kopi: number;
  susu: number;
  matcha: number;
}

export interface SimulationMenu {
  label: string;
  txName: string;
  price: number;
  priceLabel: string;
  recipeLabel: string;
  recipe: Recipe;
  wide?: boolean;
}

export const INITIAL_STOCK: StockState = {
  kopi: 1000,
  susu: 2000,
  matcha: 500,
};

export const SIMULATION_MENUS: SimulationMenu[] = [
  {
    label: "Kopi Susu Aren",
    txName: "Kopi Susu Gula Aren",
    price: 18000,
    priceLabel: "Rp 18K",
    recipeLabel: "Resep: Kopi 18g, Susu 120ml",
    recipe: { kopi: 18, susu: 120 },
  },
  {
    label: "Matcha Latte",
    txName: "Matcha Latte",
    price: 22000,
    priceLabel: "Rp 22K",
    recipeLabel: "Resep: Matcha 12g, Susu 150ml",
    recipe: { matcha: 12, susu: 150 },
  },
  {
    label: "Espresso Double Shot",
    txName: "Espresso Double Shot",
    price: 15000,
    priceLabel: "Rp 15K",
    recipeLabel: "Resep: Kopi 18g murni (Tanpa Susu)",
    recipe: { kopi: 18 },
    wide: true,
  },
];
