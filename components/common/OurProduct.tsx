"use client";
import { productsList } from "@/data/productCardData";
import React, { useState } from "react";
import ProductCard from "./ProductCard";
import Image from "next/image";
import { usePathname } from "next/navigation";

interface OurProductProps {
  showFilter?: boolean;
  title?: string;
  subtitle?: string;
}

export default function OurProduct({
  showFilter = false,
  title = "",
  subtitle = "",
}: OurProductProps) {
  const [visibleCount, setVisibleCount] = useState(9);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    { id: "all", label: "All" },
    { id: "polymers", label: "Polymers" },
    { id: "metals", label: "Metals" },
    { id: "ceramics", label: "Ceramics" },
    { id: "alloys", label: "Alloys" },
    { id: "semiconductors", label: "Semiconductors" },
    { id: "biomaterials", label: "Biomaterials" },
    { id: "nanomaterials", label: "Nanomaterials" },
  ];

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 9);
  };

  // Filter products based on selected category
  const filteredProducts =
    selectedCategory === "All"
      ? productsList
      : productsList.filter((product) => product.category === selectedCategory);

  return (
    <div className="w-full px-4 md:px-10 py-10 bg-dark-sec">
      {/* Our Products section title - Hidden on industries slug pages */}
      {!usePathname().includes("/industries/") && (
        <p className="text-sm text-primary font-medium tracking-wide">
          <span className="flex items-end mt-2">
            Our Products
            <Image
              src="/assets/icon/horizontal_black.svg"
              alt="line"
              width={40}
              height={40}
              className="ml-1 pb-1"
            />
          </span>
        </p>
      )}
      <h2 className="font-heading text-black text-3xl md:text-4xl pt-2 font-bold mb-3">
        {title}
      </h2>
      <p className="font-desc text-secondary max-w-3xl mb-8">
        {subtitle}
      </p>

      {/* Category Filter - Only shows when showFilter is true */}
      {showFilter && (
        <div className="mb-8 overflow-x-auto pb-2 hide-scrollbar">
          <div className="flex gap-3 min-w-max md:min-w-0">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => {
                  setSelectedCategory(category.label.replace(" Products", ""));
                  setVisibleCount(9);
                }}
                className={`
                  px-6 py-3 rounded-md font-medium text-sm transition-all duration-200
                  whitespace-nowrap
                  ${
                    selectedCategory === category.label.replace(" Products", "")
                      ? "bg-primary text-artboard shadow-lg"
                      : "bg-art-board text-primary border border-border hover:border-primary hover:text-primary"
                  }
                `}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredProducts.slice(0, visibleCount).map((item) => (
          <ProductCard key={item.id} {...item} />
        ))}
      </div>

      {visibleCount < filteredProducts.length && (
        <div className="flex justify-center mt-10">
          <button
            onClick={handleLoadMore}
            className="bg-primary text-white px-7 py-3 rounded-full text-sm font-medium flex items-center gap-2 hover:bg-opacity-90"
          >
            View All Products →
          </button>
        </div>
      )}
    </div>
  );
}
