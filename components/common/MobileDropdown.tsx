"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import routes from "@/app/routes";
import {
  industriesData,
  productCategories,
  productAd,
  products,
} from "@/data/dropdownData";

interface MobileDropdownProps {
  label: string;
  onNavigate?: () => void;
}

export const MobileDropdown = ({ label, onNavigate }: MobileDropdownProps) => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  // Industries dropdown
  if (label === "Industries We Serve") {
    return (
      <div className="flex flex-col gap-1 py-2 bg-white">
        <p className="text-xs text-secondary px-4 py-2 font-medium">
          Industries We Serve
        </p>
        {industriesData?.map((item, i) => (
          <Link
            key={i}
            href={`${routes?.industries}/${item?.slug}`}
            onClick={onNavigate}
            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 active:bg-gray-100"
          >
            <Image
              src={item?.icon}
              width={24}
              height={24}
              alt={item?.label}
              className="shrink-0"
            />
            <p className="font-heading text-sm text-secondary font-medium">
              {item?.label}
            </p>
          </Link>
        ))}
        <Link
          href={routes?.industries}
          onClick={onNavigate}
          className="mt-2 px-4 py-2 text-primary font-medium text-sm flex items-center gap-2"
        >
          View all Industries
          <Image
            src="/assets/icon/arrowUp.svg"
            width={10}
            height={10}
            alt="View All"
          />
        </Link>
      </div>
    );
  }

  // Products dropdown
  if (label === "Our Products") {
    return (
      <div className="flex flex-col gap-1 py-2 bg-white">
        <p className="text-xs text-secondary px-4 py-2 font-medium">
          Categories
        </p>

        {/* Categories */}
        {productCategories?.map((cat, i) => (
          <div key={i} className="flex flex-col">
            <button
              onClick={() =>
                setActiveCategory(activeCategory === cat ? null : cat)
              }
              className={`flex items-center justify-between px-4 py-3 hover:bg-gray-50 ${
                activeCategory === cat
                  ? "bg-gray-50 border-b-2 border-black mx-4"
                  : ""
              }`}
            >
              <span
                className={`font-heading text-sm font-medium text-secondary`}
              >
                {cat}
              </span>
              <Image
                src="/assets/icon/arrow_black.svg"
                width={12}
                height={12}
                alt="Toggle"
                className={`transition-transform duration-200 ${
                  activeCategory === cat ? "rotate-0" : "hidden rotate-90"
                }`}
              />
            </button>

            {/* Products under category */}
            {activeCategory === cat && (
              <div className="flex flex-col bg-gray-50 border-l-2 border-primary">
                {/* Product list */}
                <div className="flex flex-col max-h-64 overflow-y-auto">
                  {products
                    .filter((p) => p.category === cat)
                    .map((p, idx) => (
                      <Link
                        key={idx}
                        href={`${routes?.products}/${p?.slug}`}
                        onClick={onNavigate}
                        className="flex items-center gap-3 px-6 py-3 hover:bg-white active:bg-gray-100"
                      >
                        <Image
                          src={p?.icon}
                          width={20}
                          height={20}
                          alt={p?.label}
                          className="shrink-0"
                        />
                        <p className="font-heading text-sm text-secondary">
                          {p?.label}
                        </p>
                      </Link>
                    ))}
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Product Ad Section */}
        <div className="mt-4 mx-4 bg-dark-sec p-4 rounded-lg">
          <Image
            src={productAd?.image}
            width={259}
            height={200}
            className="rounded-lg object-cover w-full"
            alt="Featured"
          />
          <h4 className="font-heading font-medium text-base text-black mt-3">
            {productAd?.title}
          </h4>
          <p className="font-desc text-xs text-secondary mt-2 line-clamp-3">
            {productAd?.description}
          </p>
          <Link
            href={productAd?.link}
            onClick={onNavigate}
            className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-md text-sm font-medium hover:bg-primary/90"
          >
            Read More
            <Image
              src="/assets/icon/arrowRight.svg"
              width={16}
              height={16}
              alt="Read More"
            />
          </Link>
        </div>

        {/* View All Products */}
        <Link
          href={routes?.products}
          onClick={onNavigate}
          className="mt-4 px-4 py-2 text-primary font-medium text-sm flex items-center gap-2"
        >
          View All Products
          <Image
            src="/assets/icon/arrowUp.svg"
            width={10}
            height={10}
            alt="View All"
          />
        </Link>
      </div>
    );
  }

  // Default fallback
  return null;
};
