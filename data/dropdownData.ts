import routes from "@/app/routes";

export const industriesData = [
  { icon: "/assets/icon/food.svg", label: "Food & Beverages" },
  { icon: "/assets/icon/pharma.svg", label: "Pharmaceuticals" },
  { icon: "/assets/icon/detergents.svg", label: "Detergents & Cleaning" },
  { icon: "/assets/icon/cosmetics.svg", label: "Cosmetics & Personal Care" },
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
  },
  {
    icon: "/assets/icon/products.svg",
    label: "Polyquaternium-7",
    category: "Polymers",
  },
  {
    icon: "/assets/icon/products.svg",
    label: "Propylene glycol",
    category: "Polymers",
  },
  { icon: "/assets/icon/products.svg", label: "Glycerol", category: "Metals" },
  {
    icon: "/assets/icon/products.svg",
    label: "Butylene Glycol",
    category: "Metals",
  },
  { icon: "/assets/icon/products.svg", label: "Urea", category: "Plastics" },
  {
    icon: "/assets/icon/products.svg",
    label: "Ethylene glycol",
    category: "Plastics",
  },
  {
    icon: "/assets/icon/products.svg",
    label: "Sodium Hyaluronate",
    category: "Wood",
  },
  { icon: "/assets/icon/products.svg", label: "Sorbitol", category: "Glass" },
  { icon: "/assets/icon/products.svg", label: "Urea", category: "Composites" },
];

export const productAd = {
  image: "/assets/icon/adImage.png",
  title: "Discover Our Top Solutions",
  description: "Explore advanced chemicals designed for modern industries.",
  link: routes?.products,
};
