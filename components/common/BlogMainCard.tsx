"use client";
import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface BlogMainCardProps {
  image: string;
  categories: string[];
  title: string;
  description: string;
  author: string;
  date: string;
  link?: string;
}

export default function BlogMainCard({
  image,
  categories,
  title,
  description,
  author,
  date,
  link = "#",
}: BlogMainCardProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categoryRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const blogCategories = [
    { id: "all", label: "All" },
    { id: "industries", label: "Industries" },
    { id: "manufacturing", label: "Manufacturing" },
    { id: "oil-gas", label: "Oil & Gas" },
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
    <div className="px-4 md:px-10 md:pt-15 pt-6">
      <div className="w-full bg-white">
        <h5 className="font-heading text-black text-lg md:text-2xl font-bold mb-6">
          Browse by Categories
        </h5>

        <div className="mb-0 overflow-x-auto pb-2 hide-scrollbar">
          <div className="flex gap-3 min-w-max md:min-w-0">
            {blogCategories.map((category) => (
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
      <h2 className="text-black text-2xl font-bold">Latest Updates</h2>
      <p className="text-secondary text-sm md:text-base pt-3 pb-10 leading-relaxed line-clamp-3">
        Discover the latest trends, chemical insights, and industry news that
        matter to your business.
      </p>
      <Link
        href={link}
        className="block bg-white rounded-md border border-border p-4 hover:shadow-lg transition-all duration-300"
      >
        <div className="flex flex-col md:flex-row md:gap-6">
          <div className="relative w-full md:w-1/2 h-48 md:h-80 shrink-0">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover rounded-lg"
            />
          </div>

          <div className="w-full md:w-1/2 pr-6">
            <div className="flex gap-2 md:pt-12 pt-2 flex-wrap">
              {categories.map((cat, i) => (
                <span
                  key={i}
                  className="bg-secondary/20 text-secondary text-xs font-medium px-3 py-1 rounded-md"
                >
                  {cat}
                </span>
              ))}
            </div>

            <h3 className="text-xl md:text-2xl font-semibold pt-3 text-gray-900 leading-snug line-clamp-2">
              {title}
            </h3>

            <p className="text-gray-600 text-sm md:text-base pt-6 leading-relaxed line-clamp-3">
              {description}
            </p>

            <div className="flex items-center gap-4 text-sm text-gray-500 pt-6">
              <span className="font-medium">{author}</span>
              <span className="w-1 h-1 rounded-full bg-gray-400"></span>
              <span>{date}</span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
