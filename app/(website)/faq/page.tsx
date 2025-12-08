"use client";
import Banner2 from "@/components/common/Banner2";
import FAQ from "@/components/common/FAQ";
import { allFAQCategories } from "@/data/faqData";
import { useState, useRef } from "react";

const FAQPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categoryRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const categories = [
    { id: "all", label: "All" },
    { id: "fluid-dynamics", label: "Fluid Dynamics" },
    { id: "crop-science", label: "Crop Science" },
    { id: "energy-sector", label: "Energy Sector" },
    { id: "drug-development", label: "Drug Development" },
    { id: "culinary-arts", label: "Culinary Arts" },
    { id: "apparel-manufacturing", label: "Apparel Manufacturing" },
  ];

  const handleCategoryClick = (categoryLabel: string) => {
    setSelectedCategory(categoryLabel);

    const categoryRef = categoryRefs.current[categoryLabel];
    if (categoryRef) {
      const yOffset = -100; 
      const y =
        categoryRef.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div>
      <Banner2
        title="Frequently Asked Questions"
        subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "FAQ's", href: "/faq" },
        ]}
      />

      <div className="w-full px-4 md:px-10 py-10 bg-white">
        <h2 className="font-heading text-black text-2xl md:text-3xl font-bold mb-6">
          Browse by Categories
        </h2>

        <div className="mb-0 overflow-x-auto pb-2 hide-scrollbar">
          <div className="flex gap-3 min-w-max md:min-w-0">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategoryClick(category.label)}
                className={`
                  px-6 py-3 rounded-md font-medium text-sm transition-all duration-200
                  whitespace-nowrap
                  ${
                    selectedCategory === category.label
                      ? "bg-white text-primary shadow-lg"
                      : "bg-art-board text-secondary border border-border hover:border-primary hover:text-primary"
                  }
                `}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {categories.map((category) => {
        const faqItems =
          allFAQCategories[category.label as keyof typeof allFAQCategories];

        return (
          <div
            key={category.label}
            ref={(el) => {
              categoryRefs.current[category.label] = el;
            }}
            className="mt-8"
          >
            <h2 className="px-4 md:px-10 text-sm md:text-xl text-black font-semibold tracking-wide mb-6 md:mb-10">
              {category.label} FAQ&apos;s
            </h2>
            <FAQ items={faqItems} />
          </div>
        );
      })}
    </div>
  );
};

export default FAQPage;
