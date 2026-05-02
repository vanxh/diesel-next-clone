export type Product = {
  id: string;
  name: string;
  image: string;
  price: number;
  old?: number;
  sizes: string[];
  meta: string;
  category: "men" | "women" | "kids" | "denim";
  tags: string[];
  description?: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "1985 Larkee Straight",
    image: "/assets/1985_Larkee.jpg",
    price: 950,
    old: 1200,
    sizes: ["28", "30", "32", "34", "36"],
    meta: "Straight Fit · Indigo",
    category: "denim",
    tags: ["denim", "heritage", "new", "sale", "men"],
    description:
      "Loose, classic five-pocket cut. Reissued with raw indigo wash and a slight taper for SS26.",
  },
  {
    id: "p2",
    name: "1993 D-Vyl Wide",
    image: "/assets/1993_D-Vyl.jpg",
    price: 1100,
    old: 1400,
    sizes: ["28", "30", "32", "34"],
    meta: "Wide Leg · Mid Wash",
    category: "denim",
    tags: ["denim", "heritage", "sale", "men"],
    description:
      "Wide leg, dropped crotch, mid-rise. Skater-cut energy with vintage mid-wash treatment.",
  },
  {
    id: "p3",
    name: "1996 D-Sire Slouch",
    image: "/assets/1996_D-Sire.jpg",
    price: 1050,
    sizes: ["26", "28", "30", "32"],
    meta: "Slouchy · Vintage",
    category: "denim",
    tags: ["denim", "heritage", "women"],
    description:
      "Slouchy boyfriend silhouette with vintage indigo wash. High-rise, relaxed seat, tapered hem.",
  },
  {
    id: "p4",
    name: "2019 D-Strukt Slim",
    image: "/assets/2019_D-Strukt.jpg",
    price: 890,
    old: 1100,
    sizes: ["28", "30", "32", "34", "36"],
    meta: "Slim Straight · Stretch",
    category: "denim",
    tags: ["denim", "new", "sale", "men"],
    description:
      "Slim straight with comfort stretch. Modern fit, modern wash, daily wear icon.",
  },
  {
    id: "p5",
    name: "Logo Heritage Tee",
    image: "/assets/men_denim.jpg",
    price: 320,
    sizes: ["S", "M", "L", "XL"],
    meta: "Cotton · Crew",
    category: "men",
    tags: ["tees", "new", "men"],
    description:
      "Heavyweight cotton crew tee with classic Diesel logo print at chest.",
  },
  {
    id: "p6",
    name: "1969 D-Ebbey Bootcut",
    image: "/assets/1969_D-Ebbey.jpg",
    price: 1080,
    old: 1300,
    sizes: ["26", "28", "30", "32"],
    meta: "Bootcut · Kick Flare",
    category: "denim",
    tags: ["denim", "heritage", "sale", "women"],
    description:
      "Bootcut with kick flare. Late-60s denim attitude, mid-rise, contoured waistband.",
  },
  {
    id: "p7",
    name: "Resort Mini Dress",
    image: "/assets/women_denim.jpg",
    price: 720,
    old: 980,
    sizes: ["XS", "S", "M", "L"],
    meta: "Resort · Light Indigo",
    category: "women",
    tags: ["dress", "sale", "women"],
    description:
      "Light indigo denim mini dress. Resort fit with adjustable shoulder straps.",
  },
  {
    id: "p8",
    name: "Mini Diesel Jeans",
    image: "/assets/2019_D-Strukt.jpg",
    price: 380,
    sizes: ["4Y", "6Y", "8Y", "10Y", "12Y"],
    meta: "Kids · Slim",
    category: "kids",
    tags: ["kids", "new"],
    description:
      "Slim kids' jeans with comfort stretch. Mini Diesel attitude for the next generation.",
  },
];

export const CATEGORIES: { id: string; label: string; sectionId: string }[] = [
  { id: "men", label: "Men", sectionId: "men" },
  { id: "women", label: "Women", sectionId: "women" },
  { id: "kids", label: "Kids", sectionId: "kids" },
  { id: "denim", label: "Denim", sectionId: "denim" },
  { id: "sale", label: "Sale", sectionId: "sale" },
  { id: "bestsellers", label: "Bestsellers", sectionId: "bestsellers" },
];

export function findProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
