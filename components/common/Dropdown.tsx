"use client";
import Image from "next/image";
import Link from "next/link";
import routes from "@/app/routes";
import {
  industriesData,
  productCategories,
  productAd,
  products,
} from "@/data/dropdownData";
import { useState } from "react";

export const Dropdown = ({ label }: { label: string }) => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredProducts = activeCategory
    ? products.filter((p) => p.category === activeCategory)
    : products;

  // Industries dropdown
  if (label === "Industries We Serve") {
    return (
      <div className="fixed bg-art-board top-16 rounded-b-lg shadow-lg px-[60px] py-10 z-50 w-max max-w-[95vw] min-w-[900px] mx-auto">
        <h4 className="text-sm text-secondary gap-2">Industries We Serve</h4>

        <div className="grid grid-cols-3 gap-2">
          {industriesData?.map((item, i) => (
            <Link
              key={i}
              href={`${routes?.industries}/${item?.slug}`}
              className="flex items-center gap-3 p-5 hover:bg-gray-100 border border-transparent hover:border-primary rounded-md cursor-pointer"
            >
              <Image
                src={item?.icon}
                width={28}
                height={28}
                alt={item?.label}
              />
              <p className="font-heading font-medium text-sm text-black hover:text-primary">
                {item?.label}
              </p>
            </Link>
          ))}
        </div>

        <Link
          href={routes?.industries}
          className="mt-4 block text-center text-primary font-medium hover:underline"
        >
          <span className="font-desc font-medium flex flex-1 gap-2">
            View All Industries
            <Image
              src="/assets/icon/arrowUp.svg"
              width={10}
              height={10}
              alt="View All Industries"
            />
          </span>
        </Link>
      </div>
    );
  }

  // Products dropdown
  if (label === "Our Products") {
    return (
      <div className="fixed left-0 top-16 right-0 w-full bg-art-board shadow-xl z-50 grid grid-cols-4 gap-5 p-5 rounded-b-lg items-stretch">
        {/* Categories Column */}
        <div className="flex flex-col pl-15">
          <h4 className="font-heading font-medium text-secondary mb-4">
            Categories
          </h4>
          <div className="flex flex-col gap-2">
            {productCategories?.map((cat, i) => (
              <button
                key={i}
                onMouseEnter={() => setActiveCategory(cat)}
                className={`font-heading font-medium relative text-left py-2 px-2 border border-transparent rounded-md hover:text-primary hover:border-primary hover:bg-gray-100 flex justify-between items-center ${
                  activeCategory === cat
                    ? "text-primary border-primary"
                    : "text-secondary"
                }`}
              >
                {cat}
                {activeCategory === cat && (
                  <span className="text-orange-500 font-bold ml-2">&rarr;</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Products Column */}
        <div className="col-span-2 flex flex-col">
          <h4 className="font-heading font-medium text-secondary mb-4">
            Products
          </h4>
          <div className="grid grid-cols-2 gap-3">
            {filteredProducts?.map((p, i) => (
              <Link
                key={i}
                href={`${routes?.products}/${p?.slug}`}
                className="font-heading font-medium flex items-center gap-3 px-4 py-2 border border-transparent rounded-md cursor-pointer text-black hover:text-primary hover:border-primary hover:bg-gray-100"
              >
                <Image src={p?.icon} width={28} height={28} alt={p?.label} />
                <p>{p?.label}</p>
              </Link>
            ))}
          </div>

          <Link
            href={routes?.products}
            className="text-primary font-semibold mt-6 hover:underline"
          >
            <span className="font-desc font-medium flex flex-1 gap-2">
              View All Products
              <Image
                src="/assets/icon/arrowUp.svg"
                width={10}
                height={10}
                alt="View All Products"
              />
            </span>
          </Link>
        </div>

        <div className="bg-dark-sec pt-10 pr-10 pl-10 pb-4 rounded-lg flex flex-col h-full justify-between">
          <Image
            src={productAd?.image}
            width={259}
            height={279}
            className="rounded-lg object-cover"
            alt="Featured"
          />
          <h4 className="font-heading font-medium text-lg text-black mt-4">
            {productAd?.title}
          </h4>
          <p className=" font-desc font-medium text-sm text-secondary mt-2 text-wrap">
            {productAd?.description}
          </p>

          <button className="flex flex-1">
            <Link
              href={productAd?.link}
              className="mt-4 inline-block px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark"
            >
              <span className="font-desc font-medium flex flex-1 gap-2">
                Read More
                <Image
                  src="/assets/icon/arrowRight.svg"
                  width={20}
                  height={20}
                  alt="Read More"
                />
              </span>
            </Link>
          </button>
        </div>
      </div>
    );
  }

  // Default fallback
  return (
    <div>
      <p className="font-heading font-medium text-secondary text-sm">
        Dropdown Content Coming Soon...
      </p>
    </div>
  );
};
