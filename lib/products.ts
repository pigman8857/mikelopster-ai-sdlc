export type Product = {
  slug: string;
  brand: string;
  name: string;
  emoji: string;
  category: string;
  rating: number;
  reviews: number;
  unit: string;
  price: number;
  was?: number;
  description: string;
  details: Record<string, string>;
};

// ponytail: demo catalog in code, swap for a real data source when one exists.
export const products: Product[] = [
  {
    slug: "british-beef-mince",
    brand: "Meat Brand",
    name: "British Beef Mince (10% Fat)",
    emoji: "🥩",
    category: "Raw Meats",
    rating: 4,
    reviews: 8,
    unit: "500g",
    price: 18.5,
    was: 22.5,
    description: "Lean British beef, minced fresh and ready for bolognese, burgers or a weeknight chilli.",
    details: { Origin: "United Kingdom", Storage: "Keep refrigerated below 5°C", "Fat content": "10%" },
  },
  {
    slug: "farmhouse-soft-white",
    brand: "Farmart",
    name: "Farmart Farmhouse Soft White",
    emoji: "🍞",
    category: "Breads & Sweets",
    rating: 4,
    reviews: 5,
    unit: "800g",
    price: 12.7,
    description: "A soft white farmhouse loaf with a golden crust, baked for sandwiches and toast.",
    details: { Origin: "Baked locally", Storage: "Keep in a cool, dry place", Slices: "16" },
  },
  {
    slug: "blood-oranges",
    brand: "Brand Name",
    name: "Blood Oranges, Sweet & Juicy",
    emoji: "🍊",
    category: "Fruits & Vegetables",
    rating: 5,
    reviews: 9,
    unit: "1kg",
    price: 12.2,
    description: "Sweet, deep-red oranges with a hint of berry. Great for juicing or eating fresh.",
    details: { Origin: "Spain", Storage: "Keep in a cool place", Season: "December to April" },
  },
  {
    slug: "organic-hass-avocado",
    brand: "Farmart",
    name: "Organic Hass Avocado",
    emoji: "🥑",
    category: "Fruits & Vegetables",
    rating: 4,
    reviews: 6,
    unit: "2 pieces",
    price: 6.9,
    description: "Creamy organic avocados, picked to ripen at home within a few days.",
    details: { Origin: "Peru", Storage: "Ripen at room temperature", Certification: "Organic" },
  },
  {
    slug: "whole-fresh-milk",
    brand: "Farmart",
    name: "Whole Fresh Milk",
    emoji: "🥛",
    category: "Milks & Dairies",
    rating: 4,
    reviews: 7,
    unit: "1L",
    price: 3.4,
    description: "Fresh whole milk from local farms, pasteurized and bottled within a day of milking.",
    details: { Origin: "Local farms", Storage: "Keep refrigerated below 5°C", "Fat content": "3.5%" },
  },
  {
    slug: "atlantic-salmon-fillet",
    brand: "Farmart",
    name: "Atlantic Salmon Fillet",
    emoji: "🐟",
    category: "Frozen Seafoods",
    rating: 5,
    reviews: 8,
    unit: "400g",
    price: 16.4,
    was: 19.9,
    description: "Skin-on Atlantic salmon fillets, frozen at sea to keep their flavor and texture.",
    details: { Origin: "Norway", Storage: "Keep frozen at -18°C", Portions: "2" },
  },
];

export const findProduct = (slug: string) => products.find((p) => p.slug === slug);

export const relatedProducts = (product: Product) => products.filter((p) => p.slug !== product.slug).slice(0, 4);

export const formatPrice = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

export const savingPercent = ({ price, was }: Product) => (was ? Math.round(((was - price) / was) * 100) : 0);
