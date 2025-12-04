export interface ProductData {
  slug: string;
  banner: {
    title: string;
    casNumber: string;
    molecularFormula: string;
    molecularWeight: string;
    packSize: string;
    hsnCode: string;
    msdsLink: string;
    description: string;
    chemicalImage: string;
  };
  specifications: {
    test: string;
    specification: string;
  }[];
  hazardSymbols: string[];
  availablePackaging: string[];
  applications: {
    industry: string;
    items: {
      title: string;
      description: string;
    }[];
  }[];
  safetyHandling: string[];
}

export const productsData: ProductData[] = [
  {
    slug: "sodium-try-poly-phosphate",
    banner: {
      title: "Sodium try Poly Phostate",
      casNumber: "7446-70-0",
      molecularFormula: "Na5P3O10",
      molecularWeight: "133.34",
      packSize: "500 G",
      hsnCode: "28273200",
      msdsLink: "#",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.",
      chemicalImage: "/assets/images/sodium-try-poly-phosphate.png", // Placeholder, needs actual image
    },
    specifications: [
      {
        test: "Appearance",
        specification: "White free-flowing crystalline powder",
      },
      { test: "Odor", specification: "Slightly sweet, no strong odor" },
      {
        test: "Solubility",
        specification: "Soluble in water, insoluble in organic solvents",
      },
      { test: "Melting Point", specification: "Approximately 159 °C (318 °F)" },
      { test: "pH Level", specification: "Neutral, around 7" },
      { test: "Salinity", specification: "Low, less than 1%" },
      { test: "Temperature", specification: "Room temperature, around 20°C" },
      { test: "Dissolved Oxygen", specification: "Moderate, 5-7 mg/L" },
      { test: "Nitrogen Levels", specification: "Stable, below 10 mg/L" },
      { test: "Total Dissolved Solids", specification: "Clear, 50-150 ppm" },
      { test: "Chlorophyll Concentration", specification: "Low, 0.5-1 µg/L" },
    ],
    hazardSymbols: [
      "/assets/icon/hazard1.svg",
      "/assets/icon/hazard2.svg",
      "/assets/icon/hazard3.svg",
      "/assets/icon/hazard4.svg",
      "/assets/icon/hazard5.svg",
    ],
    availablePackaging: [
      "25 kg / 50 kg HDPE laminated bags",
      "1000 kg jumbo bags (custom available on request)",
    ],
    applications: [
      {
        industry: "Detergent industry",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Water treatment",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Leather tanning",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Textile processing",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
    ],
    safetyHandling: [
      "Store in a cool, dry area away from moisture. Avoid inhalation of dust. Use gloves and eye protection while handling.",
    ],
  },
  {
    slug: "diethylene-glycol",
    banner: {
      title: "Diethylene Glycol",
      casNumber: "7446-70-0",
      molecularFormula: "Na5P3O10",
      molecularWeight: "133.34",
      packSize: "500 G",
      hsnCode: "28273200",
      msdsLink: "#",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.",
      chemicalImage: "/assets/images/sodium-try-poly-phosphate.png", // Placeholder, needs actual image
    },
    specifications: [
      {
        test: "Appearance",
        specification: "White free-flowing crystalline powder",
      },
      { test: "Odor", specification: "Slightly sweet, no strong odor" },
      {
        test: "Solubility",
        specification: "Soluble in water, insoluble in organic solvents",
      },
      { test: "Melting Point", specification: "Approximately 159 °C (318 °F)" },
      { test: "pH Level", specification: "Neutral, around 7" },
      { test: "Salinity", specification: "Low, less than 1%" },
      { test: "Temperature", specification: "Room temperature, around 20°C" },
      { test: "Dissolved Oxygen", specification: "Moderate, 5-7 mg/L" },
      { test: "Nitrogen Levels", specification: "Stable, below 10 mg/L" },
      { test: "Total Dissolved Solids", specification: "Clear, 50-150 ppm" },
      { test: "Chlorophyll Concentration", specification: "Low, 0.5-1 µg/L" },
    ],
    hazardSymbols: [
      "/assets/icon/hazard1.svg",
      "/assets/icon/hazard2.svg",
      "/assets/icon/hazard3.svg",
      "/assets/icon/hazard4.svg",
      "/assets/icon/hazard5.svg",
    ],
    availablePackaging: [
      "25 kg / 50 kg HDPE laminated bags",
      "1000 kg jumbo bags (custom available on request)",
    ],
    applications: [
      {
        industry: "Detergent industry",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Water treatment",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Leather tanning",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Textile processing",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
    ],
    safetyHandling: [
      "Store in a cool, dry area away from moisture. Avoid inhalation of dust. Use gloves and eye protection while handling.",
    ],
  },
  {
    slug: "butylene-glycol",
    banner: {
      title: "Butylene Glycol",
      casNumber: "7446-70-0",
      molecularFormula: "Na5P3O10",
      molecularWeight: "133.34",
      packSize: "500 G",
      hsnCode: "28273200",
      msdsLink: "#",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.",
      chemicalImage: "/assets/images/sodium-try-poly-phosphate.png", 
    },
    specifications: [
      {
        test: "Appearance",
        specification: "White free-flowing crystalline powder",
      },
      { test: "Odor", specification: "Slightly sweet, no strong odor" },
      {
        test: "Solubility",
        specification: "Soluble in water, insoluble in organic solvents",
      },
      { test: "Melting Point", specification: "Approximately 159 °C (318 °F)" },
      { test: "pH Level", specification: "Neutral, around 7" },
      { test: "Salinity", specification: "Low, less than 1%" },
      { test: "Temperature", specification: "Room temperature, around 20°C" },
      { test: "Dissolved Oxygen", specification: "Moderate, 5-7 mg/L" },
      { test: "Nitrogen Levels", specification: "Stable, below 10 mg/L" },
      { test: "Total Dissolved Solids", specification: "Clear, 50-150 ppm" },
      { test: "Chlorophyll Concentration", specification: "Low, 0.5-1 µg/L" },
    ],
    hazardSymbols: [
      "/assets/icon/hazard1.svg",
      "/assets/icon/hazard2.svg",
      "/assets/icon/hazard3.svg",
      "/assets/icon/hazard4.svg",
      "/assets/icon/hazard5.svg",
    ],
    availablePackaging: [
      "25 kg / 50 kg HDPE laminated bags",
      "1000 kg jumbo bags (custom available on request)",
    ],
    applications: [
      {
        industry: "Detergent industry",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Water treatment",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Leather tanning",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Textile processing",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
    ],
    safetyHandling: [
      "Store in a cool, dry area away from moisture. Avoid inhalation of dust. Use gloves and eye protection while handling.",
    ],
  },
  {
    slug: "ethylene-glycol",
    banner: {
      title: "Ethylene Glycol",
      casNumber: "7446-70-0",
      molecularFormula: "Na5P3O10",
      molecularWeight: "133.34",
      packSize: "500 G",
      hsnCode: "28273200",
      msdsLink: "#",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.",
      chemicalImage: "/assets/images/sodium-try-poly-phosphate.png", 
    },
    specifications: [
      {
        test: "Appearance",
        specification: "White free-flowing crystalline powder",
      },
      { test: "Odor", specification: "Slightly sweet, no strong odor" },
      {
        test: "Solubility",
        specification: "Soluble in water, insoluble in organic solvents",
      },
      { test: "Melting Point", specification: "Approximately 159 °C (318 °F)" },
      { test: "pH Level", specification: "Neutral, around 7" },
      { test: "Salinity", specification: "Low, less than 1%" },
      { test: "Temperature", specification: "Room temperature, around 20°C" },
      { test: "Dissolved Oxygen", specification: "Moderate, 5-7 mg/L" },
      { test: "Nitrogen Levels", specification: "Stable, below 10 mg/L" },
      { test: "Total Dissolved Solids", specification: "Clear, 50-150 ppm" },
      { test: "Chlorophyll Concentration", specification: "Low, 0.5-1 µg/L" },
    ],
    hazardSymbols: [
      "/assets/icon/hazard1.svg",
      "/assets/icon/hazard2.svg",
      "/assets/icon/hazard3.svg",
      "/assets/icon/hazard4.svg",
      "/assets/icon/hazard5.svg",
    ],
    availablePackaging: [
      "25 kg / 50 kg HDPE laminated bags",
      "1000 kg jumbo bags (custom available on request)",
    ],
    applications: [
      {
        industry: "Detergent industry",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Water treatment",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Leather tanning",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Textile processing",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
    ],
    safetyHandling: [
      "Store in a cool, dry area away from moisture. Avoid inhalation of dust. Use gloves and eye protection while handling.",
    ],
  },
  {
    slug: "sorbitol",
    banner: {
      title: "Sorbitol",
      casNumber: "7446-70-0",
      molecularFormula: "Na5P3O10",
      molecularWeight: "133.34",
      packSize: "500 G",
      hsnCode: "28273200",
      msdsLink: "#",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.",
      chemicalImage: "/assets/images/sodium-try-poly-phosphate.png", 
    },
    specifications: [
      {
        test: "Appearance",
        specification: "White free-flowing crystalline powder",
      },
      { test: "Odor", specification: "Slightly sweet, no strong odor" },
      {
        test: "Solubility",
        specification: "Soluble in water, insoluble in organic solvents",
      },
      { test: "Melting Point", specification: "Approximately 159 °C (318 °F)" },
      { test: "pH Level", specification: "Neutral, around 7" },
      { test: "Salinity", specification: "Low, less than 1%" },
      { test: "Temperature", specification: "Room temperature, around 20°C" },
      { test: "Dissolved Oxygen", specification: "Moderate, 5-7 mg/L" },
      { test: "Nitrogen Levels", specification: "Stable, below 10 mg/L" },
      { test: "Total Dissolved Solids", specification: "Clear, 50-150 ppm" },
      { test: "Chlorophyll Concentration", specification: "Low, 0.5-1 µg/L" },
    ],
    hazardSymbols: [
      "/assets/icon/hazard1.svg",
      "/assets/icon/hazard2.svg",
      "/assets/icon/hazard3.svg",
      "/assets/icon/hazard4.svg",
      "/assets/icon/hazard5.svg",
    ],
    availablePackaging: [
      "25 kg / 50 kg HDPE laminated bags",
      "1000 kg jumbo bags (custom available on request)",
    ],
    applications: [
      {
        industry: "Detergent industry",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Water treatment",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Leather tanning",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Textile processing",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
    ],
    safetyHandling: [
      "Store in a cool, dry area away from moisture. Avoid inhalation of dust. Use gloves and eye protection while handling.",
    ],
  },
  {
    slug: "polyquaternium-7",
    banner: {
      title: "Polyquaternium-7",
      casNumber: "7446-70-0",
      molecularFormula: "Na5P3O10",
      molecularWeight: "133.34",
      packSize: "500 G",
      hsnCode: "28273200",
      msdsLink: "#",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.",
      chemicalImage: "/assets/images/sodium-try-poly-phosphate.png", 
    },
    specifications: [
      {
        test: "Appearance",
        specification: "White free-flowing crystalline powder",
      },
      { test: "Odor", specification: "Slightly sweet, no strong odor" },
      {
        test: "Solubility",
        specification: "Soluble in water, insoluble in organic solvents",
      },
      { test: "Melting Point", specification: "Approximately 159 °C (318 °F)" },
      { test: "pH Level", specification: "Neutral, around 7" },
      { test: "Salinity", specification: "Low, less than 1%" },
      { test: "Temperature", specification: "Room temperature, around 20°C" },
      { test: "Dissolved Oxygen", specification: "Moderate, 5-7 mg/L" },
      { test: "Nitrogen Levels", specification: "Stable, below 10 mg/L" },
      { test: "Total Dissolved Solids", specification: "Clear, 50-150 ppm" },
      { test: "Chlorophyll Concentration", specification: "Low, 0.5-1 µg/L" },
    ],
    hazardSymbols: [
      "/assets/icon/hazard1.svg",
      "/assets/icon/hazard2.svg",
      "/assets/icon/hazard3.svg",
      "/assets/icon/hazard4.svg",
      "/assets/icon/hazard5.svg",
    ],
    availablePackaging: [
      "25 kg / 50 kg HDPE laminated bags",
      "1000 kg jumbo bags (custom available on request)",
    ],
    applications: [
      {
        industry: "Detergent industry",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Water treatment",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Leather tanning",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Textile processing",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
    ],
    safetyHandling: [
      "Store in a cool, dry area away from moisture. Avoid inhalation of dust. Use gloves and eye protection while handling.",
    ],
  },
  {
    slug: "glycerol",
    banner: {
      title: "Glycerol",
      casNumber: "7446-70-0",
      molecularFormula: "Na5P3O10",
      molecularWeight: "133.34",
      packSize: "500 G",
      hsnCode: "28273200",
      msdsLink: "#",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.",
      chemicalImage: "/assets/images/sodium-try-poly-phosphate.png", 
    },
    specifications: [
      {
        test: "Appearance",
        specification: "White free-flowing crystalline powder",
      },
      { test: "Odor", specification: "Slightly sweet, no strong odor" },
      {
        test: "Solubility",
        specification: "Soluble in water, insoluble in organic solvents",
      },
      { test: "Melting Point", specification: "Approximately 159 °C (318 °F)" },
      { test: "pH Level", specification: "Neutral, around 7" },
      { test: "Salinity", specification: "Low, less than 1%" },
      { test: "Temperature", specification: "Room temperature, around 20°C" },
      { test: "Dissolved Oxygen", specification: "Moderate, 5-7 mg/L" },
      { test: "Nitrogen Levels", specification: "Stable, below 10 mg/L" },
      { test: "Total Dissolved Solids", specification: "Clear, 50-150 ppm" },
      { test: "Chlorophyll Concentration", specification: "Low, 0.5-1 µg/L" },
    ],
    hazardSymbols: [
      "/assets/icon/hazard1.svg",
      "/assets/icon/hazard2.svg",
      "/assets/icon/hazard3.svg",
      "/assets/icon/hazard4.svg",
      "/assets/icon/hazard5.svg",
    ],
    availablePackaging: [
      "25 kg / 50 kg HDPE laminated bags",
      "1000 kg jumbo bags (custom available on request)",
    ],
    applications: [
      {
        industry: "Detergent industry",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Water treatment",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Leather tanning",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Textile processing",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
    ],
    safetyHandling: [
      "Store in a cool, dry area away from moisture. Avoid inhalation of dust. Use gloves and eye protection while handling.",
    ],
  },
  {
    slug: "urea",
    banner: {
      title: "Urea",
      casNumber: "7446-70-0",
      molecularFormula: "Na5P3O10",
      molecularWeight: "133.34",
      packSize: "500 G",
      hsnCode: "28273200",
      msdsLink: "#",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.",
      chemicalImage: "/assets/images/sodium-try-poly-phosphate.png", 
    },
    specifications: [
      {
        test: "Appearance",
        specification: "White free-flowing crystalline powder",
      },
      { test: "Odor", specification: "Slightly sweet, no strong odor" },
      {
        test: "Solubility",
        specification: "Soluble in water, insoluble in organic solvents",
      },
      { test: "Melting Point", specification: "Approximately 159 °C (318 °F)" },
      { test: "pH Level", specification: "Neutral, around 7" },
      { test: "Salinity", specification: "Low, less than 1%" },
      { test: "Temperature", specification: "Room temperature, around 20°C" },
      { test: "Dissolved Oxygen", specification: "Moderate, 5-7 mg/L" },
      { test: "Nitrogen Levels", specification: "Stable, below 10 mg/L" },
      { test: "Total Dissolved Solids", specification: "Clear, 50-150 ppm" },
      { test: "Chlorophyll Concentration", specification: "Low, 0.5-1 µg/L" },
    ],
    hazardSymbols: [
      "/assets/icon/hazard1.svg",
      "/assets/icon/hazard2.svg",
      "/assets/icon/hazard3.svg",
      "/assets/icon/hazard4.svg",
      "/assets/icon/hazard5.svg",
    ],
    availablePackaging: [
      "25 kg / 50 kg HDPE laminated bags",
      "1000 kg jumbo bags (custom available on request)",
    ],
    applications: [
      {
        industry: "Detergent industry",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Water treatment",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Leather tanning",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Textile processing",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
    ],
    safetyHandling: [
      "Store in a cool, dry area away from moisture. Avoid inhalation of dust. Use gloves and eye protection while handling.",
    ],
  },
  {
    slug: "propylene-glycol",
    banner: {
      title: "Propylene Glycol",
      casNumber: "7446-70-0",
      molecularFormula: "Na5P3O10",
      molecularWeight: "133.34",
      packSize: "500 G",
      hsnCode: "28273200",
      msdsLink: "#",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.",
      chemicalImage: "/assets/images/sodium-try-poly-phosphate.png", 
    },
    specifications: [
      {
        test: "Appearance",
        specification: "White free-flowing crystalline powder",
      },
      { test: "Odor", specification: "Slightly sweet, no strong odor" },
      {
        test: "Solubility",
        specification: "Soluble in water, insoluble in organic solvents",
      },
      { test: "Melting Point", specification: "Approximately 159 °C (318 °F)" },
      { test: "pH Level", specification: "Neutral, around 7" },
      { test: "Salinity", specification: "Low, less than 1%" },
      { test: "Temperature", specification: "Room temperature, around 20°C" },
      { test: "Dissolved Oxygen", specification: "Moderate, 5-7 mg/L" },
      { test: "Nitrogen Levels", specification: "Stable, below 10 mg/L" },
      { test: "Total Dissolved Solids", specification: "Clear, 50-150 ppm" },
      { test: "Chlorophyll Concentration", specification: "Low, 0.5-1 µg/L" },
    ],
    hazardSymbols: [
      "/assets/icon/hazard1.svg",
      "/assets/icon/hazard2.svg",
      "/assets/icon/hazard3.svg",
      "/assets/icon/hazard4.svg",
      "/assets/icon/hazard5.svg",
    ],
    availablePackaging: [
      "25 kg / 50 kg HDPE laminated bags",
      "1000 kg jumbo bags (custom available on request)",
    ],
    applications: [
      {
        industry: "Detergent industry",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Water treatment",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Leather tanning",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Textile processing",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
    ],
    safetyHandling: [
      "Store in a cool, dry area away from moisture. Avoid inhalation of dust. Use gloves and eye protection while handling.",
    ],
  },
  {
    slug: "sodium-hyaluronate",
    banner: {
      title: "Sodium Hyaluronate",
      casNumber: "7446-70-0",
      molecularFormula: "Na5P3O10",
      molecularWeight: "133.34",
      packSize: "500 G",
      hsnCode: "28273200",
      msdsLink: "#",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.",
      chemicalImage: "/assets/images/sodium-try-poly-phosphate.png", 
    },
    specifications: [
      {
        test: "Appearance",
        specification: "White free-flowing crystalline powder",
      },
      { test: "Odor", specification: "Slightly sweet, no strong odor" },
      {
        test: "Solubility",
        specification: "Soluble in water, insoluble in organic solvents",
      },
      { test: "Melting Point", specification: "Approximately 159 °C (318 °F)" },
      { test: "pH Level", specification: "Neutral, around 7" },
      { test: "Salinity", specification: "Low, less than 1%" },
      { test: "Temperature", specification: "Room temperature, around 20°C" },
      { test: "Dissolved Oxygen", specification: "Moderate, 5-7 mg/L" },
      { test: "Nitrogen Levels", specification: "Stable, below 10 mg/L" },
      { test: "Total Dissolved Solids", specification: "Clear, 50-150 ppm" },
      { test: "Chlorophyll Concentration", specification: "Low, 0.5-1 µg/L" },
    ],
    hazardSymbols: [
      "/assets/icon/hazard1.svg",
      "/assets/icon/hazard2.svg",
      "/assets/icon/hazard3.svg",
      "/assets/icon/hazard4.svg",
      "/assets/icon/hazard5.svg",
    ],
    availablePackaging: [
      "25 kg / 50 kg HDPE laminated bags",
      "1000 kg jumbo bags (custom available on request)",
    ],
    applications: [
      {
        industry: "Detergent industry",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Water treatment",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Leather tanning",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
      {
        industry: "Textile processing",
        items: [
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
          {
            title: "Builder and Softener",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          },
        ],
      },
    ],
    safetyHandling: [
      "Store in a cool, dry area away from moisture. Avoid inhalation of dust. Use gloves and eye protection while handling.",
    ],
  },
];

export function getProductBySlug(slug: string): ProductData | undefined {
  return productsData.find((product) => product.slug === slug);
}
