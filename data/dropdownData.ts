import routes from "@/app/routes";

export const industriesData = [
  { icon: "/assets/icon/food.svg", label: "Food & Beverages", slug: "food-beverages" },
  { icon: "/assets/icon/pharma.svg", label: "Pharmaceuticals", slug: "pharmaceuticals" },
  { icon: "/assets/icon/detergents.svg", label: "Detergents & Cleaning", slug: "detergents-cleaning" },
  { icon: "/assets/icon/cosmetics.svg", label: "Cosmetics & Personal Care", slug: "cosmetics-personal-care" },
];

export const productCategories = [
  "Polymers",
  "Metals",
  "Plastics",
  "Wood",
  "Glass",
  "Composites",
];

export const products = [
  {
    icon: "/assets/icon/products.svg",
    label: "Diethylene glycol",
    category: "Polymers",
    slug: "diethylene-glycol",
  },
  {
    icon: "/assets/icon/products.svg",
    label: "Polyquaternium-7",
    category: "Polymers",
    slug: "polyquaternium-7",
  },
  {
    icon: "/assets/icon/products.svg",
    label: "Propylene glycol",
    category: "Polymers",
    slug: "propylene-glycol",
  },
  { 
    icon: "/assets/icon/products.svg", 
    label: "Glycerol", 
    category: "Metals",
    slug: "glycerol",
  },
  {
    icon: "/assets/icon/products.svg",
    label: "Butylene Glycol",
    category: "Metals",
    slug: "butylene-glycol",
  },
  { 
    icon: "/assets/icon/products.svg", 
    label: "Urea", 
    category: "Plastics",
    slug: "urea-plastics",
  },
  {
    icon: "/assets/icon/products.svg",
    label: "Ethylene glycol",
    category: "Plastics",
    slug: "ethylene-glycol",
  },
  {
    icon: "/assets/icon/products.svg",
    label: "Sodium Hyaluronate",
    category: "Wood",
    slug: "sodium-hyaluronate",
  },
  { 
    icon: "/assets/icon/products.svg", 
    label: "Sorbitol", 
    category: "Glass",
    slug: "sorbitol",
  },
  { 
    icon: "/assets/icon/products.svg", 
    label: "Sodium Try Poly Phosphate", 
    category: "Composites",
    slug: "sodium-try-poly-phosphate",
  },
];

export const productAd = {
  image: "/assets/icon/adImage.png",
  title: "Discover Our Top Solutions",
  description: "Explore advanced chemicals designed for modern industries.",
  link: routes?.products,
};
