export interface IndustryData {
  slug: string;
  banner: {
    image?: string;
    title: string;
    subtitle: string;
  };
  content: {
    aboutTitle: string;
    aboutDescription: string[];
    solutionsTitle: string;
    solutionsDescription?: string;
    solutions: {
      title: string;
      description: string;
    }[];
  };
}

export const industriesData: IndustryData[] = [
  {
    slug: "pharmaceuticals",
    banner: {
      image: "/assets/banner/pharma_banner.png",
      title: "Pharmaceutical Industry",
      subtitle:
        "Empowering innovation through high-purity chemicals and reliable supply.",
    },
    content: {
      aboutTitle: "About the Pharmaceutical Industry",
      aboutDescription: [
        "The pharmaceutical industry is at the heart of global healthcare innovation, demanding exceptional purity, consistency, and compliance in every ingredient. From drug discovery to large-scale formulation, chemical quality directly impacts the safety and efficacy of medicines.",
        "At SGS & Company, we understand the precision this industry requires. Our pharmaceutical-grade chemicals support R&D, formulation, and manufacturing processes that meet international standards like IP, BP, USP, and EP. We ensure every supply is backed by rigorous quality assurance, traceability, and regulatory compliance.",
      ],
      solutionsTitle: "Our Solutions for the Pharmaceutical Sector",
      solutionsDescription:
        "Reliable, compliant, and performance-driven — our products empower the entire pharma value chain.",
      solutions: [
        {
          title: "High-Purity Solvents",
          description:
            "Used in synthesis, purification, and analytical testing, our solvents meet the highest pharmaceutical-grade specifications.",
        },
        {
          title: "Reagents & Excipients",
          description:
            "Ensuring consistent formulation results through stable and pure excipients and reaction reagents.",
        },
        {
          title: "Water Treatment & Cleaning Agents",
          description:
            "Critical for maintaining sterile environments and equipment cleanliness in manufacturing plants.",
        },
        {
          title: "Custom Formulations",
          description:
            "Tailored chemical blends developed to support specialized drug manufacturing processes.",
        },
      ],
    },
  },
  {
    slug: "cosmetics-personal-care",
    banner: {
      image: "/assets/banner/pharma_banner.png",
      title: "Cosmetics Industry",
      subtitle:
        "Quality ingredients for safe, effective, and innovative beauty products.",
    },
    content: {
      aboutTitle: "About the Cosmetics Industry",
      aboutDescription: [
        "The cosmetics industry demands ingredients that are safe, effective, and compliant with stringent regulatory standards. Every formulation requires precise chemical compositions to ensure product quality and consumer safety.",
        "SGS & Company provides high-quality chemicals for cosmetic formulations, supporting manufacturers with reliable supply chains and comprehensive quality assurance.",
      ],
      solutionsTitle: "Our Solutions for the Cosmetics Sector",
      solutions: [
        {
          title: "Active Ingredients",
          description:
            "Premium ingredients for skincare, haircare, and personal care formulations.",
        },
        {
          title: "Preservatives & Stabilizers",
          description:
            "Ensuring product shelf life and stability across various applications.",
        },
        {
          title: "Emulsifiers & Surfactants",
          description:
            "Essential components for creating stable and effective formulations.",
        },
      ],
    },
  },
  {
    slug: "detergents-cleaning",
    banner: {
      image: "/assets/banner/pharma_banner.png",
      title: "Detergents & Cleaning Industry",
      subtitle: "Safe, compliant ingredients for quality food production.",
    },
    content: {
      aboutTitle: "About the Detergents & Cleaning Industry",
      aboutDescription: [
        "The food and beverage industry requires ingredients that meet the highest safety and quality standards. Chemical additives play crucial roles in preservation, flavor enhancement, and product consistency.",
      ],
      solutionsTitle: "Our Solutions for the Food & Beverage Sector",
      solutions: [
        {
          title: "Food-Grade Additives",
          description:
            "Safe and compliant additives for various food applications.",
        },
        {
          title: "Preservatives",
          description:
            "Extending shelf life while maintaining product quality and safety.",
        },
        {
          title: "Processing Aids",
          description:
            "Supporting efficient manufacturing processes in food production.",
        },
      ],
    },
  },
  {
    slug: "food-beverages",
    banner: {
      image: "/assets/banner/pharma_banner.png",
      title: "Food & Beverages Industry",
      subtitle: "Safe, compliant ingredients for quality food production.",
    },
    content: {
      aboutTitle: "About the Food & Beverage Industry",
      aboutDescription: [
        "The food and beverage industry requires ingredients that meet the highest safety and quality standards. Chemical additives play crucial roles in preservation, flavor enhancement, and product consistency.",
      ],
      solutionsTitle: "Our Solutions for the Food & Beverage Sector",
      solutions: [
        {
          title: "Food-Grade Additives",
          description:
            "Safe and compliant additives for various food applications.",
        },
        {
          title: "Preservatives",
          description:
            "Extending shelf life while maintaining product quality and safety.",
        },
        {
          title: "Processing Aids",
          description:
            "Supporting efficient manufacturing processes in food production.",
        },
      ],
    },
  },
];

export function getIndustryBySlug(slug: string): IndustryData | undefined {
  return industriesData.find((industry) => industry.slug === slug);
}
