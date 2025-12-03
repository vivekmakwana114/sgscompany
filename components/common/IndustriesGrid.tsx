"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import routes from "@/app/routes";

interface IndustryItem {
  id: number;
  title: string;
  description: string;
  icon: string;
  slug: string;
}

const industriesList: IndustryItem[] = [
  {
    id: 1,
    title: "Food & Beverages",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt consectetur adipiscing elit.",
    icon: "/assets/icon/food.svg",
    slug: "food-beverages",
  },
  {
    id: 2,
    title: "Pharmaceuticals",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt consectetur adipiscing elit.",
    icon: "/assets/icon/pharma.svg",
    slug: "pharmaceuticals",
  },
  {
    id: 3,
    title: "Cosmetics & Personal Care",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt consectetur adipiscing elit.",
    icon: "/assets/icon/cosmetics.svg",
    slug: "cosmetics-personal-care",
  },
  {
    id: 4,
    title: "Detergents & Cleaning",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt consectetur adipiscing elit.",
    icon: "/assets/icon/detergents.svg",
    slug: "detergents-cleaning",
  },
  {
    id: 5,
    title: "Food & Beverages",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt consectetur adipiscing elit.",
    icon: "/assets/icon/food.svg",
    slug: "food-beverages",
  },
  {
    id: 6,
    title: "Pharmaceuticals",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt consectetur adipiscing elit.",
    icon: "/assets/icon/pharma.svg",
    slug: "pharmaceuticals",
  },
  {
    id: 7,
    title: "Cosmetics & Personal Care",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt consectetur adipiscing elit.",
    icon: "/assets/icon/cosmetics.svg",
    slug: "cosmetics-personal-care",
  },
  {
    id: 8,
    title: "Detergents & Cleaning",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt consectetur adipiscing elit.",
    icon: "/assets/icon/detergents.svg",
    slug: "detergents-cleaning",
  },
  {
    id: 9,
    title: "Food & Beverages",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt consectetur adipiscing elit.",
    icon: "/assets/icon/food.svg",
    slug: "food-beverages",
  },
  {
    id: 10,
    title: "Pharmaceuticals",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt consectetur adipiscing elit.",
    icon: "/assets/icon/pharma.svg",
    slug: "pharmaceuticals",
  },
];

export default function IndustriesGrid() {
  const [visibleCount, setVisibleCount] = useState(9);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 9);
  };

  return (
    <div className="w-full px-4 md:px-10 py-10 bg-white">
      <p className="text-sm text-primary font-medium tracking-wide">
        <span className="flex items-end mt-2">
          Industries We Serve
          <Image
            src="/assets/icon/horizontal_black.svg"
            alt="line"
            width={40}
            height={40}
            className="ml-1 pb-1"
          />
        </span>
      </p>
      <h2 className="font-heading pt-3 text-black text-3xl md:text-4xl font-bold mb-3">
        Delivering Chemicals that Power
        <br />
        Every Industry
      </h2>
      <p className="font-desc text-secondary max-w-3xl mb-8">
        We serve diverse industries with high-quality specialty chemicals,
        ensuring reliable solutions for every sector.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {industriesList.slice(0, visibleCount).map((item) => (
          <Link
            href={`${routes?.industries}/${item.slug}`}
            key={item.id}
            className="border border-orange-200 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300 block"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="shrink-0">
                <Image
                  src={item.icon}
                  alt={item.title}
                  width={32}
                  height={32}
                  className="w-8 h-8"
                />
              </div>
              <h3 className="font-heading text-lg font-bold text-black">
                {item.title}
              </h3>
            </div>
            <p className="text-sm text-secondary leading-relaxed">
              {item.description}
            </p>
          </Link>
        ))}
      </div>

      {visibleCount < industriesList.length && (
        <div className="flex justify-center mt-10">
          <button
            onClick={handleLoadMore}
            className="bg-primary text-white px-7 py-3 rounded-full text-sm font-medium flex items-center gap-2 hover:bg-opacity-90"
          >
            View all Industries →
          </button>
        </div>
      )}
    </div>
  );
}
