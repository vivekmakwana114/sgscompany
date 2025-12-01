"use client";
import { productsList } from "@/data/productCardData";
import React, { useState } from "react";
import ProductCard from "./ProductCard";
import Image from "next/image";

export default function OurProduct() {
  const [visibleCount, setVisibleCount] = useState(9);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 9); // load next 9 cards
  };

  return (
    <div className="w-full px-4 md:px-10 py-10 bg-dark-sec">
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
      <h2 className="font-heading text-black text-3xl md:text-4xl font-bold mb-3">
        Specialty Chemicals for Every Need
      </h2>
      <p className="font-desc text-secondary max-w-3xl mb-8">
        From raw materials to advanced formulations, our product range delivers
        performance, quality, and reliability for all industries.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {productsList.slice(0, visibleCount).map((item) => (
          <ProductCard key={item.id} {...item} />
        ))}
      </div>

      {visibleCount < productsList.length && (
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
